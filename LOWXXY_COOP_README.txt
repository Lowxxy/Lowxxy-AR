LOWXXY WORKSHOP V237 — GITHUB PAGES UPDATE

Replace playground.html in the existing GitHub Pages game. Both devices
must refresh to V237.

- Neutral camera starts facing forward. The overview fits both mirrored
  side angles using the same room center, radius and vertical framing.
  It does not shrink back inside the fitted bounds afterward. Mobile
  landscape controls use equal left and right safe-area margins.
  Zoom still follows your own LOWXXY, and each player keeps their camera.
- Multiplayer conveyor no longer leaves uncredited rows parked after a
  box fills, moves away, or the printer cools down. The host alone
  produces inventory; the guest removes expired or blocked visual rows
  and interpolates the active host queue. Same stale-row cleanup applies
  to the shared playground printer.
- King Hubris's curtain stays open during scored gameplay (solo, co-op
  and practice). In the playground you can still open/close it; the host
  shares the same curtain position/animation phase with the guest.
- The shared playground now replicates impact damage, broken parts,
  mirror shattering, falling scenery and smoke/spark state from the host.
  A guest's hits are sent reliably to the host. Both can directly drag
  and throw the main playground props, easel, paint cans, booth sign,
  ropes and other named objects. The originating player's throw and
  host scene damage determine the shared visible state.
- Retains V236 moving booth/easel swap, custom shirt artwork replication,
  box awards and all existing co-op shift mechanics.

Validated JavaScript syntax, ZIP integrity, simulated room and start,
mirrored landscape/portrait camera math, blocked and stale conveyor rows,
shared scenery fall and curtain state, scored curtain lock, previous
station swap and box credit. Each device still locally simulates some
sandbox props/particles; the actual online two-phone visual experience
requires live testing.
