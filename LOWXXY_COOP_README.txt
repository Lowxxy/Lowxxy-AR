LOWXXY WORKSHOP V233 — GITHUB PAGES UPDATE
Replace playground.html in the existing GitHub Pages game. Both players
must refresh and load V233. No server address or separate installation.

New multiplayer changes:
- The countdown is directly above the missed-customer meter at the bottom.
- The booth retains the original shirt sign and hanging rope while rolling.
- The booth starts at its original upper-left position, waits two minutes,
  rolls along the outer/front lane to the lower-right space opposite the
  trampoline (approximately eight seconds), and waits two minutes before
  returning. Orders and their creation/expiry timers pause during transit.
  Delivery resumes when the booth stops.
- Only one player can reserve/use the trampoline at once. The host
  arbitrates simultaneous requests; reservation is released on leaving.
- The player's character gets a gold grab halo while a friend is dragging
  it, briefly lingering after release.
- The new King Hubris challenge is “A little royal sabotage!”:
  “Working together, are we? Grab your partner and toss them around!
  Let’s see how well you work together now! Ribbit!”
  Reward: $20 and one blank shirt.
- V232 paint customization and one-click multiplayer departure are retained.

JavaScript syntax, ZIP integrity, mocked multiplayer connections, booth
path/timing, order freeze/resume, and trampoline ownership/denial/release
were tested. Actual two-device 3D rendering and touch interaction still
need live testing.
