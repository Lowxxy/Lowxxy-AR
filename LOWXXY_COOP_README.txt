LOWXXY WORKSHOP V230 — GITHUB PAGES CO-OP
=========================================
Extract the ZIP and upload playground.html to the same location as your
existing playground.html in GitHub. Replace that one file only; keep your
other AR and website files intact. Keep V228 as a backup.
Open the published HTTPS game on both devices. In Pause, select Host
Multiplayer. Share the six-digit code displayed. On the friend's device,
select Join Friend, enter the code and tap Join Friend again. Both players
automatically enter the co-op workshop after connecting. No server address
or installation. Leave Multiplayer returns to your saved solo game.

The guest wears a gold crown. The conveyor divides the room, with booth
and trampoline on the left, design on the right and crossover at the front.
Carry a prepared shirt and approach your friend; a gold ring indicates
when you can tap them to hand it over. Players can change roles freely.
Orders and the production box are shared, each player has their own local
camera, cash, challenges and stock, and the end score combines cash.

Networking: public PeerJS cloud signaling and browser WebRTC data channels.
An internet connection and compatible browser are required. This prototype
does not run its own relay; restrictive NAT/firewalls may block connections.
The public signaling service is external and has no availability guarantee.
The library loads only when multiplayer is selected. If an attempt fails,
check the code and try again, or use a different network.

Prototype limitations retained from V229: the host controls shared conveyor
and customer deals; guest upgrades and royal customer deals are not yet
synchronized. Environmental physics, Hubris appearances, tomatoes and most
cosmetic effects remain local. Shared box collection uses a tap. Host departure
requires a new room. Solo save is preserved separately.

Checked: embedded JavaScript syntax, ZIP integrity, mocked two-player connection,
room codes, shared snapshots, reliable event acknowledgment, third-player
rejection and disconnect handling. Actual internet play and 3D mobile rendering
have not been tested in this environment. Test both devices before publishing
the update to your main audience.
