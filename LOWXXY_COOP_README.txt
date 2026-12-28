LOWXXY V243 — Shared multiplayer tutorial and connection update

GITHUB
1. Extract the ZIP.
2. Replace playground.html in your existing GitHub repository.
3. Add lowxxy-multiplayer.json beside playground.html.
4. Wait for Pages to deploy. Refresh / reopen on BOTH devices.
5. Host multiplayer and share the new six-digit code.

NEW SHARED TUTORIAL
Both players enter a live practice shift the first time either needs it.
Both see the same lesson and stage progress. Both can move freely and
practice collecting shirts, designing, passing, dropping/recovering,
delivering, bouncing, box throws, upgrades, royal bargains and the
booth/easel swap. Either player can skip or exit for both players.
Practice progress, orders, inventory and cash are temporary. The
normal team shift is restored afterwards. Open Pause > Multiplayer
tutorial to repeat the practice.

CONNECTION
The six-digit code stays the same for the host during a failed handshake.
Joining retries automatically. Additional STUN discovery servers and
longer timeouts improve direct connections. Both players must be on V243.
This is not restricted to local Wi-Fi; direct connections can work across
the internet. But NAT / cellular / firewall restrictions can block them.

WORLDWIDE RELAY — ONE-TIME OWNER SETUP (NOT INSTALLED YET)
The game now supports an authorized TURN relay, which WebRTC uses when
a direct connection is blocked. Friends do NOT enter a server address.
They only enter the room code as before. A relay must be provisioned
and configured; the JSON is intentionally empty until then.

Optional relay-setup/ contains a Cloudflare Worker starter and config.
Do not upload that folder to GitHub Pages. Deploy it separately:
1. Create your own Cloudflare Realtime TURN key:
   https://developers.cloudflare.com/realtime/turn/
2. Edit relay-setup/wrangler.toml: set GAME_ORIGIN to the exact HTTPS
   origin of your game (no path or trailing slash); set TURN_KEY_ID.
3. From the relay-setup folder, with Node/npm and Wrangler installed:
   npx wrangler login
   npx wrangler secret put TURN_KEY_SECRET
   npx wrangler deploy
   The secret command prompts you privately. Do not commit your secret.
4. Edit lowxxy-multiplayer.json on GitHub:
   {"iceEndpoint":"https://YOUR-WORKER.workers.dev/ice"}
   Use your actual deployed Worker URL. For a different TURN provider,
   use an HTTPS endpoint returning {"iceServers":[...]}, with CORS
   permitting your game's origin and temporary credentials.
5. Deploy and test using one phone on Wi-Fi and another on cellular.
   Check that both devices load V243. Test a geographically remote user
   next. Review relay usage/billing and add stronger abuse controls before
   a public launch. Basic per-IP rate limit and origin check are provided;
   origin checks are not authentication, and rates are approximate.
   If the relay is unavailable the game can still attempt direct WebRTC.

Cloudflare instructions:
https://developers.cloudflare.com/realtime/turn/generate-credentials/
https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/

No AR/scanner/selfie/collection or single-player feature files changed.
Network and tutorial state logic passed simulated regression tests and
JavaScript syntax checks. Real devices, remote networks, and WebGL
visuals have not been tested here. A working relay cannot be guaranteed
until the account is configured and tested; public signaling must
also be reachable.
