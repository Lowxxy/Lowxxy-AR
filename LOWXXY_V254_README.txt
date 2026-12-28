LOWXXY V254 — Dedicated app legal page
Replace index.html, playground.html, service-worker.js in the GitHub
repository root. Add legal.html and keep COPYRIGHT.txt there.
Existing AR/collection/selfie assets are unchanged. Pause menu legal
links now open the dedicated app page, with anchors for each section.
AR landing includes a small Privacy & Terms link before camera use.
Shopify links appear only in the app legal page.
The service worker retains its existing cache name, so warmed AR
assets are not deliberately purged. The legal page is small and cached.
After deployment, close and reopen the app; reload once if the old
service worker still displays an old landing page. Test both legal links.
Review the draft legal page before publication. In particular confirm
rights ownership, actual data flows, children's privacy obligations,
contact details and the store policy links. This is not legal advice.
Validation: JavaScript syntax, presence of links, and identical packed
game assets checked. Live device and GitHub deployment not tested.
