LOWXXY WORKSHOP — V242
GitHub Pages replacement for V241.

Extract this ZIP and replace playground.html in the existing GitHub repository.
Both multiplayer devices need V242; refresh the page on both devices.

Changes:
- Finished shirts drop to the floor when a player is grabbed or knocked
  over, in solo and multiplayer. The shirt stays at the pre-grab position,
  rather than travelling with a thrown character.
- Tap the dropped shirt to walk to it and recover it. In co-op either player
  can collect it; the original owner grants the item only once. A shirt whose
  order expires is removed unless it can match another waiting order.
- The multiplayer tutorial automatically appears on each device's first
  co-op shift, independently of the solo tutorial. It uses the existing
  LOWXXY/King Hubris tutorial card for a step-by-step walkthrough. It does
  not reset the shared game into solo practice mode. Reopen it from Pause >
  Multiplayer tutorial. The shared shift waits while either player reads.
- Existing solo interactive practice tutorial is retained. The V241
  printer and scoreboard corrections are retained.

Validation: all embedded JavaScript passed syntax checks. Simulated tests
passed for solo and co-op shirt drops/recovery, one-time remote grants,
in-flight handoff rejection, tutorial progression and shared tutorial pause,
camera, network/reconnect, printer, hub and scenery transfer.
Live two-device WebRTC gameplay and WebGL visuals were not tested here.
