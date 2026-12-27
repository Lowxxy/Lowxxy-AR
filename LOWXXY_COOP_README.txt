LOWXXY WORKSHOP — V238
GitHub Pages replacement for V237

Extract the ZIP and replace playground.html in your existing repository.
Keep the rest of your existing repository and multiplayer connection setup.
Both players must refresh and run V238.

Changes
- Tighter phone camera with less space visible above and outside the workshop.
- Shared wallet and blank-shirt supply; starts with $48 and 6 blanks in co-op.
- Host-approved Hubris deals, challenges and upgrades prevent double purchases.
- Shared full shirt box and rewards whether the host or friend receives a dump.
- Mirrored booth and art station positions keep their original footprint and angle.
- Networked character poses, plush and many movable props, artwork IDs, shirt
  pickup transfers, printing, curtain and breakable environment states.
- Remote portal transition pose and visibility, including leaving the workshop.
- Each player keeps an independent camera; real-world camera video is not shared.

Validation: inline JavaScript syntax and simulated room, lobby, station swap,
team purchases, shirt ownership, box rewards, and camera tests passed.
Live two-device browser/WebGL testing has not been performed. Some cosmetic
effects remain client-local; this is synchronized game state, not streamed video.
