LOWXXY WORKSHOP — V239
GitHub Pages replacement for V238.

Extract this ZIP and replace playground.html in the existing GitHub repository.
Both players must refresh and use V239 before hosting/joining.

Changes:
- Only the character inside the shirt box is hidden; the other avatar's
  rendering continues. The friend can tap the occupied box to request exit.
- Overhead cooperative camera, symmetric left/right rotation at all zooms,
  with wider vertical orbit allowance on phone.
- Pose interpolation adapts to packet spacing and validates incoming poses.
- Motion packets take priority over image/paint transfers; network backpressure
  limits queued bytes.
- Host decides scene destruction, including fall parameters; guest applies
  the authoritative result. Persistent props share spill, damage, hat and wobble
  states, and return logic no longer runs for a non-owner.
- Box and cart movement interpolate; preserve stack count during a guest spill.
- Art keys preserve artwork that was originally supplied by the other player.

Validation: JavaScript syntax, mocked two-player room and event transport,
team purchases, prop ownership, shirt transfers, box visibility path,
pose interpolation, camera symmetry in both phone orientations and scene
replication tests passed. Actual browser/WebGL and two-phone network testing
could not be completed in this environment. Latency and remaining cosmetic
differences are not guaranteed eliminated.
