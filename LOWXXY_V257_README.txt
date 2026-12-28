LOWXXY V257 — Fast welcome + restored crown animation

GitHub Pages:
1. Extract the ZIP.
2. Upload the root files to the existing LOWXXY AR repository, replacing
   matching files. Merge assets/lowxxy-intro-v257.mp4 into the existing
   assets folder; do not delete other assets or files.
3. Wait for GitHub Pages to deploy. Refresh/reopen once to install the
   updated service worker.

The welcome layout and controls render independently of the animation.
Scanner preloading remains prioritized. The optional 493 KB intro is
requested at low priority only after the static welcome is painted.
If loading is slow, data saver/reduced motion is enabled, autoplay is
unavailable, or the visitor enters the scanner, the animation is skipped
or cancelled. It never gates START THE SHOW. On phones the compositor
uses a smaller canvas and draws only new video frames. Buffers and
decoders are released on completion or scanner entry. Heavy continuous
title-background animations were disabled, while the approved design
and character popout remain.

Restores the original crown slip and push-up gesture using the user's
existing model and hand animation. The feet remain behind the screen,
the torso remains opaque, the logo remains fixed, and the warp is gone.
The VR/XR icon remains hidden in the collection animation viewer.
The V256 game, legal page and collection files are unchanged.

Validation: JavaScript syntax, simulated startup/return, cancellation,
fallback, and resource-release tests passed; the 177-frame clip was
encoded and checked. Real phone startup time and camera permissions
must still be verified after deployment.
