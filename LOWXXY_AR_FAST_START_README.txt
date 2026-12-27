LOWXXY AR — FAST START UPDATE
Compatible with the existing V242 workshop.

INSTALL:
Extract this ZIP into the root of your current Lowxxy-AR GitHub repository,
replacing only index.html, selfie.html, collection.html, preview.html and
service-worker.js. Keep your existing playground.html (V242), all assets,
icons, manifest and other repository files. Do not delete any files.

The initial launch after installing this update may still require internet
and may take longer while the new service worker activates and fills its
cache. Refresh the app once after deployment.

CHANGES:
- Home UI appears without waiting for the external AR engine. Engine loading
  is shared and retriable. The scanner no longer waits for all GLB downloads
  via the asset manager; unused chainmail GLB removed from preload only.
- Prioritize AR, selfie, and collection pages. The service worker installs a
  compact AR shell and warms only AR/collection/selfie dependencies.
  Playground is fetched only when its link is selected, always preferring
  the live deployed version. Existing V242 game code is untouched.
- Cached AR assets load without checking the network on every request.
  Cached AR pages open immediately and refresh in the background.
- When the screen is hidden, stop the camera and remember the scanner.
  On return, attempt camera recovery without reloading the AR engine.
  A recently used scanner can also restore after a browser discards its tab.
  Camera permission prompts and browser restrictions still apply.
- Selfie camera recovery, lower preview resolution on constrained devices,
  GPU-to-CPU pose-tracker fallback, and reduced background processing.
  Collection preview downloads only the animation being viewed.
- Existing Shop and Instagram links open externally; collection and selfie
  return via browser history when opened from the scanner.
- No new mode, no new visible buttons, and no redesign.

VALIDATION:
All inline JS and the service worker passed Node syntax checks. Simulated
cache/install/route and engine lifecycle/retry tests passed. A real Chromium
launch was blocked by the unavailable browser executable. Verify on your
actual iPhone/Android: first launch, scan all designs, animation preview,
selfie shoulder tracking and photo, shop/Instagram, lock/unlock, and game
navigation. Offline use requires assets to have been cached successfully;
new installations still need internet, and shop/Instagram need connectivity.
