LOWXXY V246 — local Wi-Fi connection update

1. Extract this ZIP and replace playground.html in your existing
   Lowxxy-AR GitHub repository. Leave all other files alone.
2. Wait until GitHub Pages finishes deploying. Fully reopen the game
   on both phones; the multiplayer menu must show V246.
3. Connect both phones to the same normal Wi-Fi with internet access.
   Select Host Multiplayer, then Join Friend using the six-digit code.

Both players now start with the exact same local-only WebRTC settings.
If that route fails, both retry with direct STUN-assisted discovery,
without changing the room code. No relay server, additional account,
installation, or server address is needed. The existing public room
signaling service remains necessary to exchange the connection details.
Gameplay is peer-to-peer. The AR scanner and existing game mechanics
are unchanged.

Tests: both sides' LAN-first route settings, native signaling and
candidate ordering, dual-sided fallback, handshake, reconnect, shared
tutorial, and message fragmentation passed in simulation. Inline
JavaScript syntax validated. Physical-phone testing remains necessary.
Not every browser or Wi-Fi network permits direct WebRTC. If direct
routes are blocked, a phone hotspot can help; relay service would be
required to guarantee reachability on networks that block direct
connections, and is not included.
