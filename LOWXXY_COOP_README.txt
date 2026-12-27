LOWXXY WORKSHOP V232 — GITHUB PAGES UPDATE

Replace playground.html in the existing GitHub Pages game. Both devices
must load the same V232 version. No server address or separate installation.

V232 changes:
- Existing character paint follows your own LOWXXY into co-op.
- Pause > Paint LOWXXY opens the original character paint editor. Press Done
  to return to the same spot. Both players see each other's individual paint.
- Full-color appearance is transmitted separately from animated pose data.
  Paint stays attached to the original rig. Undo and clear synchronize.
- Your own paint is saved locally in the browser's IndexedDB when supported;
  it is not replaced by your friend's paint. Private browsing or cleared
  browser storage may prevent persistence across a reload.
- Leave Multiplayer closes the connection and returns immediately to the solo
  workshop lobby, without confirmation or page reload. A previously active
  solo shift is available through Resume shift. Co-op cash is not written to
  the solo save. The other player can leave their session separately.

All V231 multiplayer layout, cart, box, friend ragdoll, crown, shadows and
tomato mechanics remain. The same public PeerJS signaling service and browser
WebRTC transport are used. Actual two-device WebGL rendering remains
untested here. JavaScript syntax, zip integrity, mocked connection, lossless
paint encode/decode, chunk transfer, remote clear, and immediate in-memory
solo-state restoration passed automated tests.
