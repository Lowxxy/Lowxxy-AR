LOWXXY V249 — Royal friend-throw challenge fix

Replace playground.html in the existing LOWXXY AR GitHub repository.
Wait for Pages to deploy, then reopen on both devices (V249).

Dragging and releasing your friend now completes A little royal
sabotage when it is the active Royal Challenge, whether the host
or the guest performs the throw. The target confirms the actual
release to the host. A single successful toss awards the team
once, including in the shared tutorial. Canceled drags do not
award rewards. The practice lesson also progresses even when
the player already knows how to toss their friend and skips
opening the challenge card.

The direct Wi-Fi connection logic, throwing physics, color-only
gameplay shirts, and other tutorial steps are unchanged.

Simulated end-to-end interaction tests covered both multiplayer
roles, ordinary gameplay and practice, cancellation, duplicate
messages, stale rewards, and tutorial progression. Other network
and tutorial regression tests passed. Physical phone testing is
still needed.
