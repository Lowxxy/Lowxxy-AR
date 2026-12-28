LOWXXY V259 — Phone-compatible welcome animation

If V258 is already deployed, replace index.html and service-worker.js
and add BOTH new WebP files to the existing assets folder.
Otherwise upload the ZIP contents, merging your assets folder.
Do not delete other files.

V259 replaces the hidden MP4 + canvas intro playback with native
transparent animated WebP images. It does not depend on phone video
autoplay permission, a video-frame callback, or the prior 2.6 second
load timeout. It still loads at low priority after the title renders,
and cancels immediately on Start the Show. The phone version is
approximately 757 KiB; the desktop version is approximately 1.2 MiB.
Only one is requested. Reduced motion shows the character inside the
TV without the large screen movement. The crown gesture and approved
one-time animation remain. If the new file is missing or incompatible,
the normal title remains usable.

The workshop game, collection viewer, collection data and V258 legal
terms are unchanged. The old V257 MP4 may remain in assets; V259 does
not request it.

After GitHub Pages deploys, close and reopen the app or refresh once.
If you see the old cached version, reload the app page again.
Do not clear browser storage or site data unless you intend to remove
saved progress. Actual physical phone playback still requires testing.
