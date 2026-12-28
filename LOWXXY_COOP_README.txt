LOWXXY V247 — shared multiplayer tutorial update

Replace playground.html in the existing LOWXXY AR GitHub repository.
Leave every other file unchanged. Wait for GitHub Pages to deploy,
then reopen the game on both devices. Both multiplayer menus must
show V247. The working V246 direct Wi-Fi connection implementation
is unchanged; the room protocol's version identifier is updated
to keep old and new tutorial versions from mixing.

The shared tutorial now uses the existing single-player gold glow
to spotlight the order card, its correct paint and print controls,
Speed I, the royal blank-shirt bundle, and royal challenge cards.
The shirt exchange lesson says to get close, not meet at a fixed spot.
Two extra interactive lessons use the real Royal Challenge mechanics:
grab your friend, then zoom in and perform the splits on your own
LOWXXY. Both players share the progression; practice rewards don't
affect the real shift.

Replay it using Multiplayer tutorial in the pause menu.
The single-player tutorial, AR scanner, and network connection
mechanics remain unchanged.

JavaScript syntax, simulated shared tutorial and UI target tests,
and the V246 connection regression suite passed. Real-device
visual and gesture testing is still recommended.
