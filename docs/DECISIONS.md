# Decisions

| Decision | Reason |
|---|---|
| Keep Node + Express + Socket.IO | Sites' Worker hosting cannot run this existing Socket.IO architecture; retaining it avoids an unsafe migration. |
| 20 Hz simulation / broadcast each tick | Smooth enough for this small arena while keeping implementation simple. |
| Continuous coordinates, grid tiles | Responsive movement with clear authoritative tile checks. |
| `socket.io-client` dev dependency | Enables an end-to-end connection/room smoke test. |
| Swap as server-side shuffle | Ensures every survivor receives a prior survivor position simultaneously. |
| First to three points | Directly implements the competition prompt. |
| Host-selectable swap cadence | Lets a room tune chaos before launch while retaining server-side validation and a single shared setting. |
| Client-side snapshot interpolation | Smooths Canvas rendering at display-frame rate without predicting or changing server-authoritative gameplay. |
| Tactical neon UI system | Research-guided reduction of visual noise: consistently framed HUD blocks, strong danger contrast, and explicit control feedback keep the arena readable at a glance. |

