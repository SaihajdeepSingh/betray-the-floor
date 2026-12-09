# Game Design

## Rules

Two to four players enter a private room. Players use WASD or arrow keys to move continuously in a 15×15 floating arena. A safe tile becomes cracking when stepped on and collapses permanently two seconds later. Leaving the arena, entering a collapsed tile, or being on one as it collapses eliminates the player.

The host may also begin a solo practice round. Practice ends when the player falls, gives no point, and is intended for learning the movement and collapse timing.

## Mobile controls

Mobile players use a persistent four-way on-screen D-pad under the arena. Pressing a direction emits the same directional input intent as WASD/arrow keys; the server applies movement and sends the resulting shared state. The page accounts for mobile safe areas and uses a one-column layout on narrow screens.

The last living player earns one point. If every player is eliminated during the same simulation tick, the round is a draw. First to three points wins the match. The host starts/restarts rounds without recreating the room.

## Betrayal mechanic

Every 15 seconds, the server randomly permutes surviving players' positions simultaneously. The HUD presents a countdown and the Canvas flashes on each swap. Positions are only drawn from survivors, so no player is duplicated or lost.

## Presentation

The intended experience is a neon arcade game: dark blue-black field, cyan/violet glow, yellow timing information, individual player colours, and visible red cracked tiles. Readability has priority over effects.

