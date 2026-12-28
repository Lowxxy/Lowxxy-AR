LOWXXY V255 — Welcome screen + fast AR

Replace index.html and service-worker.js in the existing GitHub root.
The ZIP also includes the unchanged V254 game, legal page and copyright
notice so a previous V254 installation is not required. Do not delete
other files or assets.

Fresh launches show the original welcome screen and START THE SHOW
button, even if the scanner had been used recently. The Privacy & Terms
link is underneath LOWXXY PLAYGROUND. AR engine preloading and warmed
asset caching are unchanged. Already-open scanner tabs still resume
after a background pause; an explicit in-app return from a collection,
selfie, or playground may resume the scanner directly, as before.

Close/reopen the app after GitHub Pages deploys. If the old welcome
behavior is cached, reload the page once to install the new worker.
JavaScript syntax and simulated launch/return checks passed. Physical
device timing and camera permission behavior still need live testing.
