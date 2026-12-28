LOWXXY V250 — multiplayer phone camera update

Replace playground.html in the existing LOWXXY AR GitHub repository.
Wait for Pages to deploy, then reopen on both devices (V250).

The phone multiplayer gameplay camera now frames the wider room
more tightly, using the visible conveyor height and the stations'
core footprints. The symmetrical framing keeps the same distance
and centering when orbiting left or right; the station centers
are kept within the screen. Zoom still follows the local LOWXXY.
The slightly raised minimum effective pitch and continuous dark
studio floor prevent exposing the edge of the floor at low angles.
Some peripheral station edges may be cropped in narrow portrait
view to avoid zooming too far out; the station centers stay usable.

Single-player camera math, original physics bounds, network
transport, tutorial and gameplay behavior remain unchanged.
180 simulated camera configurations (portrait, landscape, desktop,
various orbit angles, heights and zooms) passed. The original
assets and script syntax were verified. Real phone visual testing
is still needed.
