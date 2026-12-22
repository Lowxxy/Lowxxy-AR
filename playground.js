// LOWXXY Playground prototype: WebGL2 skinning + constrained Verlet particles.
// All dependencies and the original character mesh are served locally.
const $=s=>document.querySelector(s), canvas=$('#world'), stage=$('#stage'), state=$('#state'), hint=$('#hint');
const message=$('#message'), messageText=$('#messageText'), retry=$('#retry'), shadow=$('#shadow');
const reset=$('#reset'), wave=$('#wave');
const V=(x=0,y=0,z=0)=>[x,y,z], add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,s)=>a.map(x=>x*s), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), len=a=>Math.hypot(...a), norm=a=>mul(a,1/(len(a)||1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), I=[0,0,0,1];
const qnorm=q=>mul(q,1/(len(q)||1)), qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qaxis=(axis,a)=>[...mul(norm(axis),Math.sin(a/2)),Math.cos(a/2)];
function rot(q,v){const t=mul(cross(q.slice(0,3),v),2);return add(v,add(mul(t,q[3]),cross(q.slice(0,3),t)))}
function between(a,b){a=norm(a);b=norm(b);const d=dot(a,b);if(d<-.9999){let ax=cross(a,Math.abs(a[0])<.8?[1,0,0]:[0,1,0]);return qaxis(ax,Math.PI)}return qnorm([...cross(a,b),1+d])}
function frame(x,y){x=norm(x);const z=norm(cross(x,y));return [x,norm(cross(z,x)),z]}
function matrixQ(m){const [x,y,z]=m, a=x[0],b=y[1],c=z[2],t=a+b+c;let q;if(t>0){let s=2*Math.sqrt(t+1);q=[(y[2]-z[1])/s,(z[0]-x[2])/s,(x[1]-y[0])/s,s/4]}else if(a>b&&a>c){let s=2*Math.sqrt(1+a-b-c);q=[s/4,(y[0]+x[1])/s,(z[0]+x[2])/s,(y[2]-z[1])/s]}else if(b>c){let s=2*Math.sqrt(1+b-a-c);q=[(y[0]+x[1])/s,s/4,(z[1]+y[2])/s,(z[0]-x[2])/s]}else{let s=2*Math.sqrt(1+c-a-b);q=[(z[0]+x[2])/s,(z[1]+y[2])/s,s/4,(x[1]-y[0])/s]}return qnorm(q)}
const inverseQ=q=>[-q[0],-q[1],-q[2],q[3]];
const DT=1/60;let gl,program,rig,particles={},links=[],mode='idle',grab=null,releaseAt=0,recoverStart=0,recoverPose={},waveAt=-1e5,clock=0,previous=0,acc=0,raf=0,ready=false,hidden=false,halfX=1,halfY=1,centerY=.85,baseQ=I,lastStatus='';
const sides=['Left','Right'], core=['Hips','LeftUpLeg','RightUpLeg','LeftArm','RightArm','Neck'];
const chain=side=>[[side+'Arm',side+'ForeArm'],[side+'ForeArm',side+'Hand'],[side+'Hand',side+'HandTip'],[side+'UpLeg',side+'Leg'],[side+'Leg',side+'Foot'],[side+'Foot',side+'ToeBase']];
let names=[],rest={},skinMatrices;
function status(s,h){if(lastStatus!==s){state.textContent=s;lastStatus=s}if(h&&hint.textContent!==h)hint.textContent=h}
function distance(a,b){return len(sub(rest[a],rest[b]))}
function connect(a,b,stiff=1){links.push({a,b,dist:distance(a,b),stiff})}
function bodyFrame(p){return frame(sub(p.LeftArm,p.RightArm),sub(mul(add(p.LeftArm,p.RightArm),.5),p.Hips))}
function setup(){
 names=rig.boneNames;rest=rig.rest;skinMatrices=new Float32Array(names.length*16);
 const physical=[...core,'Head','HeadTop',...sides.flatMap(s=>[s+'ForeArm',s+'Hand',s+'HandTip',s+'Leg',s+'Foot',s+'ToeBase'])];
 const radii={Hips:.10,Neck:.1,Head:.169,HeadTop:.044};
 for(const n of physical){let radius=radii[n]??(n.endsWith('HandTip')?.046:n.endsWith('Foot')?.075:n.endsWith('ToeBase')?.045:n.endsWith('Hand')?.059:n.endsWith('Leg')?.065:.053);particles[n]={p:rest[n].slice(),prev:rest[n].slice(),radius}}
 for(let i=0;i<core.length;i++)for(let j=i+1;j<core.length;j++)connect(core[i],core[j]);
 connect('Neck','Head');connect('Head','HeadTop');connect('Neck','HeadTop',.95);connect('LeftArm','Head',.7);connect('RightArm','Head',.7);
 for(const side of sides)for(const [a,b] of chain(side))connect(a,b);
 baseQ=matrixQ(bodyFrame(rest));placeIdle(0);
}
function pointMap(){return Object.fromEntries(Object.entries(particles).map(([n,p])=>[n,p.p]))}
function standPose(t,offset=0){
 const p=Object.fromEntries(Object.keys(particles).map(n=>[n,rest[n].slice()]));
 // Relax Maya's T-pose. Arm lengths stay exact; fingers remain attached to the hands.
 const motion=Math.sin(t*2.0), greeting=t-waveAt>=0&&t-waveAt<2.8;
 for(const side of sides){
  const k=side==='Left'?1:-1;const arm=side+'Arm',elbow=side+'ForeArm',wrist=side+'Hand',tip=side+'HandTip';
  let upper=norm([k*.52,-.85,.04+motion*.035]), lower=norm([k*.09,-.98,.12]), hand=norm([k*.15,-.98,.09]);
  if(greeting&&side==='Right'){
   const w=Math.min(1,(t-waveAt)*4,(2.8-(t-waveAt))*4);upper=norm(mix(upper,[-.8,.6,0],w));lower=norm(mix(lower,[-.28,.95,.13],w));hand=norm(mix(hand,[-.30+.45*Math.sin((t-waveAt)*13),.95,.05],w));
  }
  p[elbow]=add(p[arm],mul(upper,distance(arm,elbow)));p[wrist]=add(p[elbow],mul(lower,distance(elbow,wrist)));p[tip]=add(p[wrist],mul(hand,distance(wrist,tip)));
 }
 const pivot=p.Hips.slice(),sway=qaxis([0,0,1],Math.sin(t*1.4)*.025);
 for(const n of Object.keys(p)){p[n]=add(add(pivot,rot(sway,sub(p[n],pivot))),[offset,0,0])}
 const minY=Math.min(...sides.flatMap(s=>[p[s+'Foot'][1]-.075,p[s+'ToeBase'][1]-.045]));for(const n in p)p[n][1]-=minY;
 return p;
}
function placeIdle(t){const p=standPose(t);for(const n in particles){particles[n].p=p[n];particles[n].prev=p[n].slice()}}
function restart(){grab=null;mode='idle';waveAt=-1e5;placeIdle(clock);status('Ready','Tap him, grab a limb, or swipe to toss him.')}
function beginRecover(){mode='recover';recoverStart=clock;recoverPose=Object.fromEntries(Object.entries(particles).map(([n,p])=>[n,p.p.slice()]));status('Getting up','LOWXXY is getting back up.')}
function physics(){
 if(mode==='idle'){placeIdle(clock);if(lastStatus==='Hello!'&&clock-waveAt>2.8)status('Ready','Tap him, grab a limb, or swipe to toss him.');return}
 if(mode==='recover'){
  const t=clamp((clock-recoverStart)/.85,0,1),ease=t*t*(3-2*t),target=standPose(clock);
  for(const n in particles){particles[n].p=mix(recoverPose[n],target[n],ease);particles[n].prev=particles[n].p.slice()}
  if(t===1){mode='idle';status('Ready','Tap him, grab a limb, or swipe to toss him.')}return
 }
 for(const p of Object.values(particles)){let v=mul(sub(p.p,p.prev),.977);p.prev=p.p.slice();p.p=add(p.p,add(v,[0,-4.9*DT*DT,0]))}
 const wall=Math.max(.47,halfX-.05);
 for(let iter=0;iter<13;iter++){
  if(grab){const p=particles[grab.name];p.p=mix(p.p,grab.target,.85)}
  for(const {a,b,dist,stiff} of links){const pa=particles[a],pb=particles[b],d=sub(pb.p,pa.p),l=len(d);if(l<1e-7)continue;
   const wa=grab?.name===a?0:1,wb=grab?.name===b?0:1,sum=wa+wb||1;const change=mul(d,(l-dist)/l*stiff);
   pa.p=add(pa.p,mul(change,wa/sum));pb.p=sub(pb.p,mul(change,wb/sum));
  }
  for(const [n,p] of Object.entries(particles)){
   if(p.p[1]<p.radius){p.p[1]=p.radius;if(iter===12){p.prev[0]=p.p[0]-(p.p[0]-p.prev[0])*.72;p.prev[2]=p.p[2]-(p.p[2]-p.prev[2])*.72;p.prev[1]=p.p[1]+Math.min(.014,Math.abs(p.p[1]-p.prev[1])*.25)}}
   p.p[0]=clamp(p.p[0],-wall+p.radius,wall-p.radius);p.p[1]=Math.min(p.p[1],centerY+halfY*.9-p.radius);p.p[2]=clamp(p.p[2],-.70,.70);
  }
 }
 if(mode==='loose'&&clock-releaseAt>2.7)beginRecover()
}
function transformForBone(name,p,coreQ){
 const pos=rest[name], bodyPos=add(p.Hips,rot(coreQ,sub(pos,rest.Hips)));
 let q=coreQ,at=bodyPos;
 if(name==='Head'){at=p.Head;q=qmul(between(rot(coreQ,sub(rest.HeadTop,rest.Head)),sub(p.HeadTop,p.Head)),coreQ)}
 else if(name==='Neck'){at=p.Neck;q=qmul(between(rot(coreQ,sub(rest.Head,rest.Neck)),sub(p.Head,p.Neck)),coreQ)}
 else{
  for(const side of sides){
   for(const [a,b] of chain(side)){
    if(name===a){at=p[a];q=qmul(between(rot(coreQ,sub(rest[b],rest[a])),sub(p[b],p[a])),coreQ)}
   }
   if(name===side+'ToeBase'){at=p[name];q=qmul(between(rot(coreQ,sub(rest[name],rest[side+'Foot'])),sub(p[name],p[side+'Foot'])),coreQ)}
   if(name===side+'Shoulder'){at=bodyPos}
  }
 }
 // World-space transform from original bind geometry into posed geometry.
 const x=rot(q,[1,0,0]),y=rot(q,[0,1,0]),z=rot(q,[0,0,1]),tr=sub(at,rot(q,pos));return [...x,0,...y,0,...z,0,...tr,1]
}
function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function initGL(buffer){
 gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});if(!gl)throw Error('WebGL 2 is not available on this device.');
 const vs=compile(gl.VERTEX_SHADER,`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;layout(location=1) in vec3 normal;layout(location=2) in vec4 joints;layout(location=3) in vec4 weights;layout(location=4) in vec3 color;
 uniform mat4 bones[${names.length}];uniform vec4 view;out vec3 n;out vec3 col;
 void main(){mat4 skin=bones[int(joints.x)]*weights.x+bones[int(joints.y)]*weights.y+bones[int(joints.z)]*weights.z+bones[int(joints.w)]*weights.w;
 vec3 p=(skin*vec4(position,1.)).xyz;n=normalize(mat3(skin)*normal);col=color;
 float y=(p.y-view.z)*.982-p.z*.189;float depth=(p.y-view.z)*.189+p.z*.982;
 gl_Position=vec4(p.x/view.x,y/view.y,-depth/4.,1.);}`);
 const fs=compile(gl.FRAGMENT_SHADER,`#version 300 es
 precision mediump float;in vec3 n;in vec3 col;out vec4 outputColor;
 void main(){vec3 N=normalize(n);float a=max(dot(N,normalize(vec3(-.5,.8,1.))),0.);float b=max(dot(N,normalize(vec3(.8,.3,-.9))),0.);float rim=pow(1.-abs(N.z),2.);
 vec3 base=mix(vec3(.028),vec3(.93),sqrt(max(col,vec3(0.))));vec3 c=base*(.47+.50*a)+vec3(.09,.075,.04)*b+vec3(.11,.085,.04)*rim;outputColor=vec4(c,1.);}`);
 program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const vertexBytes=rig.vertexCount*rig.stride*4;
 if(buffer.byteLength!==vertexBytes+rig.indexCount*2)throw Error('Character asset is incomplete.');
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(buffer,0,rig.vertexCount*rig.stride),gl.STATIC_DRAW);
 const attrs=[[3,0],[3,3],[4,6],[4,10],[3,14]];attrs.forEach(([n,offset],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,rig.stride*4,offset*4)});
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(buffer,vertexBytes,rig.indexCount),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);program.bones=gl.getUniformLocation(program,'bones[0]');program.view=gl.getUniformLocation(program,'view');
}
function size(){
 const r=canvas.getBoundingClientRect();const dpr=Math.min(devicePixelRatio||1,1.5);const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 const aspect=w/h;halfY=Math.max(.94,.73/aspect);halfX=halfY*aspect;centerY=halfY-.29;
}
function project(p){return [(p[0]/halfX*.5+.5)*canvas.clientWidth,(.5-((p[1]-centerY)*.982-p[2]*.189)/halfY*.5)*canvas.clientHeight]}
function pointerWorld(x,y,z=0){const r=canvas.getBoundingClientRect();return [((x-r.left)/r.width*2-1)*halfX,(((.5-(y-r.top)/r.height)*2*halfY)+z*.189)/.982+centerY,z]}
function draw(){
 const p=pointMap(),q=qmul(matrixQ(bodyFrame(p)),inverseQ(baseQ));for(let i=0;i<names.length;i++)skinMatrices.set(transformForBone(names[i],p,q),i*16);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(program.bones,false,skinMatrices);gl.uniform4f(program.view,halfX,halfY,centerY,0);gl.drawElements(gl.TRIANGLES,rig.indexCount,gl.UNSIGNED_SHORT,0);
 const floor=project([p.Hips[0],0,p.Hips[2]]);shadow.style.left=floor[0]+'px';shadow.style.top=floor[1]+'px';shadow.style.opacity=String(clamp(1-(p.Hips[1]-.45)*.65,.16,.8));
}
function frameLoop(ts){if(!ready||hidden)return;const interval=mode==='idle'?30:15;if(previous&&ts-previous<interval){raf=requestAnimationFrame(frameLoop);return}const delta=previous?Math.min((ts-previous)/1000,.055):0;previous=ts;acc+=delta;while(acc>=DT){clock+=DT;physics();acc-=DT}draw();raf=requestAnimationFrame(frameLoop)}
function pick(x,y){
 const r=canvas.getBoundingClientRect(),m=[x-r.left,y-r.top],unit=r.height/(halfY*2),p=pointMap();let closest=null,score=Infinity;
 const choices=[['Head',.24],['Hips',.14],['Neck',.115],...sides.flatMap(s=>[[s+'ForeArm',.105],[s+'Hand',.10],[s+'HandTip',.095],[s+'Leg',.105],[s+'Foot',.1],[s+'ToeBase',.09],[s+'Arm',.07]])];
 for(const [n,rad] of choices){const xy=project(p[n]);const d=Math.hypot(m[0]-xy[0],m[1]-xy[1]),ratio=d/(rad*unit+9);if(ratio<=1&&ratio<score){score=ratio;closest=n}}return closest
}
function down(e){
 if(!ready||grab||e.button!==0)return;const name=pick(e.clientX,e.clientY);if(!name){return}e.preventDefault();
 canvas.setPointerCapture(e.pointerId);const p=particles[name].p,z=p[2],world=pointerWorld(e.clientX,e.clientY,z);
 grab={name,id:e.pointerId,z,offset:sub(p,world),target:p.slice(),startX:e.clientX,startY:e.clientY,last:world,t:performance.now(),velocity:V(),moved:false};mode='drag';status('Grabbed','Drag and release to toss LOWXXY.');
}
function move(e){
 if(!grab||e.pointerId!==grab.id)return;e.preventDefault();const world=pointerWorld(e.clientX,e.clientY,grab.z),now=performance.now(),dt=Math.max((now-grab.t)/1000,.012);
 grab.velocity=mix(grab.velocity,mul(sub(world,grab.last),1/dt),.6);grab.last=world;grab.t=now;grab.target=add(world,grab.offset);if(Math.hypot(e.clientX-grab.startX,e.clientY-grab.startY)>5)grab.moved=true;
}
function end(e,cancel=false){
 if(!grab||e.pointerId!==grab.id)return;const g=grab;grab=null;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
 let v=cancel||performance.now()-g.t>120?V():g.velocity;const speed=len(v);if(speed>4.8)v=mul(v,4.8/speed);
 if(!g.moved&&!cancel){v=[(particles[g.name].p[0]>.03?1:-1)*.8,.35,-.6];status('Poked','He felt that!')}
 else status('Tossed','Watch him tumble, then get back up.');
 for(const [n,p] of Object.entries(particles)){const k=n===g.name?1:.52;p.prev=sub(p.p,mul(v,DT*k))}
 mode='loose';releaseAt=clock;
}
canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',e=>end(e));canvas.addEventListener('pointercancel',e=>end(e,true));canvas.addEventListener('lostpointercapture',e=>{if(grab?.id===e.pointerId)end(e,true)});
canvas.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(ready){restart();waveAt=clock;status('Hello!','LOWXXY says hello.')}}});
reset.addEventListener('click',restart);wave.addEventListener('click',()=>{restart();waveAt=clock;status('Hello!','LOWXXY says hello.');});
retry.addEventListener('click',()=>location.reload());
document.addEventListener('visibilitychange',()=>{hidden=document.hidden;cancelAnimationFrame(raf);if(hidden){if(grab){grab=null;mode='loose';releaseAt=clock}}else if(ready){previous=0;acc=0;raf=requestAnimationFrame(frameLoop)}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;cancelAnimationFrame(raf);message.hidden=false;messageText.textContent='Graphics paused. Reload to return to LOWXXY.';retry.hidden=false;reset.disabled=wave.disabled=true;status('Paused')});
async function start(){try{const assets=new URL('./',import.meta.url);const [r,b]=await Promise.all([fetch(new URL('lowxxy-rig.json',assets)),fetch(new URL('lowxxy.mesh',assets))]);if(!r.ok||!b.ok)throw Error('Some character files could not load.');rig=await r.json();const binary=await b.arrayBuffer();setup();initGL(binary);size();new ResizeObserver(()=>{if(ready){size();draw()}}).observe(stage);ready=true;reset.disabled=wave.disabled=false;message.hidden=true;restart();draw();raf=requestAnimationFrame(frameLoop)}catch(err){console.error(err);messageText.textContent='Could not load LOWXXY. '+err.message;retry.hidden=false;status('Unavailable')}}
start();
