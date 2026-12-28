LOWXXY V260 — Original welcome screen restored

If V259 is already deployed, replace index.html and service-worker.js
in the repository root. Otherwise upload all files from this ZIP.
Keep the existing assets and icons; no new animation assets are needed.
The previously uploaded intro MP4/WebP files may remain unused.

This release restores the V255 welcome screen, including its original
subtle TV animation. No character popout, external intro animation load,
video decoder, or new canvas is started. Fast AR preloading, scanner
resume, Start the Show, collection, selfie, game and legal updates
remain intact. Collection viewer VR icon remains hidden.

Refresh or reopen after GitHub Pages deploys to install the new worker.
Do not clear site data because that can remove saved game progress.
