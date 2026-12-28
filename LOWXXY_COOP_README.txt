LOWXXY V245 — direct connection transport replacement

Replace playground.html in the existing GitHub repository. No other
files are required. Once Pages finishes its deployment, fully reopen
the game on both phones; the multiplayer menu should say V245.

Connect both phones to the same normal Wi-Fi with internet access.
Host multiplayer, then join with its six-digit code. No Cloudflare,
TURN service, extra app, account, or manual address is needed.

This release replaces the previous PeerJS WebRTC negotiation wrapper
with a native WebRTC connection. The same public PeerServer service
only brokers the room code and connection negotiation. The game
gathers the initial network candidates before exchanging SDP, queues
early candidates until the remote description is ready, ignores an
unusable individual candidate, and supports a local-only Wi-Fi retry.
A pending connection can be replaced by the same guest without
invalidating the host's room. The shared tutorial is unchanged.

If a connection cannot open, the status shows the ICE state and route
counts (local/remote). Both phones must have the same current version.
A router that isolates Wi-Fi clients or a browser/network blocking
WebRTC may still prevent direct connections. A phone hotspot is another
simple network to try, with no software installation. No QR or
server address is involved.

All inline scripts passed JavaScript syntax validation. Simulated
native signaling and candidate ordering, delayed handshake/lost
control packets, local Wi-Fi retry, reconnection and tutorial tests
passed. This release has not yet been deployed or tested on physical
phones. A guaranteed connection across every network would require
a separately provisioned relay; no relay has been added.
