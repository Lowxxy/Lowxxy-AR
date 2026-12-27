LOWXXY WORKSHOP — V240
GitHub Pages replacement for V239.

Extract the ZIP and replace playground.html in your existing GitHub repository.
Both phones must refresh and use V240 to join the same room.

Changes:
- A temporary link error keeps the friend’s last valid pose visible rather
  than clearing the avatar. Both clients try to rejoin the same authenticated
  room automatically without restarting the game. Shared simulation pauses
  while reconnecting; explicit Leave Multiplayer still exits the room.
- Large network messages are fragmented into bounded chunks. Host-authoritative
  scenery destruction sends separately and applies atomically on the guest.
- Camera zoom, orbit, elevation limits and default angle match solo mode.
  Each player maintains their own camera; map geometry still affects framing.
- At team game over or a confirmed End team shift, the host records the
  combined score and both players return to the ordinary playground.
  The royal board shows team best, last team score and served/missed totals.
  Host can start another round without creating a new room.
- Leaving multiplayer restores the original saved individual score and
  individual scoreboard view. Team scores are retained within the active room,
  not added to individual best scores.
- Round identifiers reject delayed finish/start or gameplay events.

Validation: JavaScript syntax, simulated large-message and reconnect traffic,
reliable queued event delivery, scene transfer with 75 broken pieces, shared
hub return, next-round/stale packet handling, and camera math passed.
Live two-phone WebRTC/WebGL testing was not performed. Recovery depends on
the network and public connection service and cannot guarantee zero downtime.
