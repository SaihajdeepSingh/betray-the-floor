# Known Issues

- Automated verification passed (8 tests); browser multi-client testing remains pending.
- No public deployment or verified public link exists. The project needs a Node host with WebSocket support; Sites is not suitable for this Socket.IO architecture.
- The mute button is a visual control only; sound effects have not yet been implemented.
- Room state is intentionally in-memory and disappears on server restart.
- When the Node server restarts, active browser tabs must create or join a room again. The client now returns to the menu on disconnect rather than retaining a stale board.
- Resolved: `round:start` previously crashed Node because the server mistook the client payload `{}` for the acknowledgement callback. The event contract and live test now cover this payload shape.
- Mobile D-pad behavior is implemented but has not yet been manually tested on physical iOS/Android hardware.
- Public deployment is blocked: the local Git repository has no remote, and the installed GitHub and Render plugins have no recorded authorization scopes or accessible resources.

