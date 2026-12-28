// Deploy to Cloudflare Workers, not GitHub Pages.
// Never put TURN_KEY_SECRET in a repository or browser.
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!env.GAME_ORIGIN || origin !== env.GAME_ORIGIN) {
      return new Response("Forbidden", { status: 403 });
    }
    const headers = {
      "Access-Control-Allow-Origin": env.GAME_ORIGIN,
      "Vary": "Origin",
      "Cache-Control": "no-store",
      "Content-Type": "application/json"
    };
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (new URL(request.url).pathname !== "/ice" || request.method !== "GET") return reply({error:"Not found"},404);
    if (!env.TURN_KEY_ID || !env.TURN_KEY_SECRET || !env.ICE_RATE_LIMITER) return reply({error:"Relay not configured"},503);
    // IP limits are a basic abuse guard, not user authentication. For a public
    // launch add a global quota/monitoring and stronger access control.
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.ICE_RATE_LIMITER.limit({key:ip});
    if (!success) return reply({error:"Try again shortly"},429);
    try {
      const url = "https://rtc.live.cloudflare.com/v1/turn/keys/" + encodeURIComponent(env.TURN_KEY_ID) + "/credentials/generate-ice-servers";
      const r = await fetch(url, {
        method: "POST",
        headers: {"Authorization":"Bearer "+env.TURN_KEY_SECRET,"Content-Type":"application/json"},
        body: JSON.stringify({ttl: 14400})
      });
      if (!r.ok) return reply({error:"Relay temporarily unavailable"},502);
      const data = await r.json();
      if (!Array.isArray(data.iceServers)) return reply({error:"Invalid relay response"},502);
      return reply({iceServers:data.iceServers});
    } catch {
      return reply({error:"Relay temporarily unavailable"},502);
    }
  }
};
