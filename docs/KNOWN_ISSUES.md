# Known Issues

- Automated verification passes 11 tests; browser multi-client testing remains pending.
- The live public deployment is `https://betray-the-floor.onrender.com`. Render's Node Web Service supports this Socket.IO architecture; Sites remains unsuitable for it.
- The mute button is a visual control only; sound effects have not yet been implemented.
- Room state is intentionally in-memory and disappears on server restart.
- A Render auto-deploy or service restart terminates active Socket.IO connections and clears every in-memory room. Players then see `Connection lost. Create or join a room again.` and must create or join a new room; this is not an elimination or scoring event.
- Resolved: `round:start` previously crashed Node because the server mistook the client payload `{}` for the acknowledgement callback. The event contract and live test now cover this payload shape.
- Mobile D-pad behavior is implemented but has not yet been manually tested on physical iOS/Android hardware.
- Render's free Web Service can spin down after inactivity; the first mobile request can take 50 seconds or more before Socket.IO becomes available.

