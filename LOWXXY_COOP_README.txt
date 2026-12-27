LOWXXY WORKSHOP — V241
GitHub Pages replacement for V240.

Extract the ZIP and replace playground.html in your existing GitHub repository.
Both players must refresh and use V241.

Changes:
- The team returns to the playground after a shift, but the score board
  starts closed. Tap the large physical screen to display the team score.
  Solo score behavior stays unchanged.
- Machine cover retains its existing gold material with fully opaque,
  depth-tested rendering, including floor and mirror passes.
- The host controls the playground printer's shirt queue, print heat,
  cool-down and artwork. Guest takes a moving shirt only after the host
  grants it, preventing duplicate shirts.
- Preserve belt shirts during network delays and pauses; remove them only
  when the host reports their removal.
- Limit concurrent printer items to six and machine-generated loose shirts
  to fourteen. Rapid taps are throttled. Reflection refreshes are capped
  during printing when the camera is stationary; camera changes refresh
  immediately.

Validation: JavaScript syntax and simulated printer, shirt transfer,
network reconnect, shared hub, scene transfer and camera tests passed.
Actual two-phone network performance and WebGL visual appearance were not
tested in this environment.
