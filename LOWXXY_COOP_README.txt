LOWXXY V244 — same-Wi-Fi multiplayer connection repair

No Cloudflare account, TURN configuration, server address or extra app.
This version keeps the shared interactive co-op tutorial from V243.

INSTALL
Replace only playground.html in the existing GitHub repository.
Wait for GitHub Pages to deploy. Close/reopen the game on BOTH phones.
The old lowxxy-multiplayer.json is no longer used and can be left alone.

PLAY
1. Connect both phones to the SAME normal Wi-Fi with internet access.
   Guest Wi-Fi can isolate devices from each other; avoid this.
2. Open the game, pause, tap Host Multiplayer.
   The message must say V244 and show a new six-digit code.
3. On the second phone, pause, tap Join Friend, enter the new code and join.
4. Keep both browsers open while they connect. If the first connection
   fails, the game retries and tries a local-only Wi-Fi candidate route.
5. Once connected, the players enter the same playground. The host
   presses Play to begin. First-timers share the interactive practice.

CHANGES
- Retried room handshake rather than a one-shot message exchange.
- Handles an early or missed HELLO, ACCEPT, START, or reconnect reply.
- Keeps the host's room code after an unsuccessful connection.
- Uses explicit guest IDs and direct WebRTC; retries local LAN candidates
  if connection negotiation fails. No owner-side setup.
- More specific messages identify Wi-Fi negotiation, old game builds,
  missing rooms, and workshop initialization failures.

PeerJS's public room-signaling service is still used automatically and
requires internet access. Direct WebRTC may be blocked by network or
browser policies. This is not a promise of internet-wide multiplayer.
If both devices still fail on the same Wi-Fi, report the exact message
on BOTH devices; it identifies which stage failed. Try normal Safari
or Chrome rather than an embedded app browser.

VALIDATION
JavaScript syntax checks passed. Simulated two-player tests passed for
missing handshake packets, delayed channel opening, a failed initial
ICE attempt with local-only retry, reconnect, and the shared tutorial.
Actual two-phone WebRTC connectivity has not been verified here.
No AR, scanner, selfie, collection, or other game assets changed.
