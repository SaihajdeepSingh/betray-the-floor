let flashUntil = 0;
let previousFrameAt = performance.now();
const visualPositions = new Map();

export function triggerSwapFlash() { flashUntil = performance.now() + 650; }

// The server owns targets; this map only eases the Canvas between snapshots.
export function syncPlayerMotion(state, { teleport = false } = {}) {
  if (state.status !== 'playing') { visualPositions.clear(); return; }
  const liveIds = new Set();
  for (const player of state.players) {
    if (!player.alive) continue;
    liveIds.add(player.id);
    const visual = visualPositions.get(player.id);
    if (!visual || teleport) visualPositions.set(player.id, { x: player.x, y: player.y, targetX: player.x, targetY: player.y });
    else Object.assign(visual, { targetX: player.x, targetY: player.y });
  }
  for (const id of visualPositions.keys()) if (!liveIds.has(id)) visualPositions.delete(id);
}

function positionFor(player, frameDelta) {
  let visual = visualPositions.get(player.id);
  if (!visual) {
    visual = { x: player.x, y: player.y, targetX: player.x, targetY: player.y };
    visualPositions.set(player.id, visual);
  }
  const easing = 1 - Math.exp(-frameDelta / 55);
  visual.x += (visual.targetX - visual.x) * easing;
  visual.y += (visual.targetY - visual.y) * easing;
  return visual;
}

export function render(canvas, state, selfId, frameAt = performance.now()) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const cell = size / state.gridSize;
  const now = Date.now();
  const frameDelta = Math.min(80, Math.max(0, frameAt - previousFrameAt));
  previousFrameAt = frameAt;
  ctx.clearRect(0, 0, size, size);
  const backdrop = ctx.createLinearGradient(0, 0, size, size);
  backdrop.addColorStop(0, '#0a1726'); backdrop.addColorStop(1, '#050914');
  ctx.fillStyle = backdrop; ctx.fillRect(0, 0, size, size);
  const tiles = new Map(state.tiles.map((tile) => [`${tile.x},${tile.y}`, tile]));

  for (let y = 0; y < state.gridSize; y += 1) for (let x = 0; x < state.gridSize; x += 1) {
    const tile = tiles.get(`${x},${y}`); const left = x * cell + 2; const top = y * cell + 2; const side = cell - 4;
    if (tile?.state === 'collapsed') { ctx.fillStyle = '#03060b'; ctx.fillRect(left, top, side, side); ctx.strokeStyle = '#111827'; ctx.strokeRect(left, top, side, side); continue; }
    const cracking = tile?.state === 'cracking'; const remaining = cracking ? Math.max(0, (tile.collapseAt - now) / 2000) : 1;
    ctx.fillStyle = cracking ? `rgba(104,35,61,${.55 + (1 - remaining) * .35})` : '#122238'; ctx.fillRect(left, top, side, side);
    ctx.strokeStyle = cracking ? '#fb7185' : '#2d526e'; ctx.lineWidth = cracking ? 2 : 1; ctx.strokeRect(left, top, side, side);
    ctx.fillStyle = cracking ? '#fb718522' : '#7dd3fc0d'; ctx.fillRect(left + 3, top + 3, side - 6, Math.max(2, side * .08));
    if (cracking) { ctx.strokeStyle = '#ffd0d9'; ctx.beginPath(); ctx.moveTo((x + .18) * cell, (y + .22) * cell); ctx.lineTo((x + .48) * cell, (y + .48) * cell); ctx.lineTo((x + .78) * cell, (y + .25) * cell); ctx.lineTo((x + .92) * cell, (y + .8) * cell); ctx.stroke(); }
  }

  if (state.status !== 'playing') return;
  for (const player of state.players) {
    if (!player.alive) continue;
    const position = positionFor(player, frameDelta); const px = position.x * cell; const py = position.y * cell;
    ctx.beginPath(); ctx.arc(px, py, cell * .3, 0, Math.PI * 2); ctx.fillStyle = player.color; ctx.shadowBlur = 24; ctx.shadowColor = player.color; ctx.fill(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(px, py, cell * .18, 0, Math.PI * 2); ctx.fillStyle = '#ecfeff'; ctx.fill();
    if (player.id === selfId) { ctx.beginPath(); ctx.arc(px, py, cell * .37, 0, Math.PI * 2); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.fillStyle = '#07101b'; ctx.textAlign = 'center'; ctx.font = `800 ${Math.max(13, cell * .18)}px ui-monospace, monospace`; ctx.fillText(player.username.toUpperCase(), px, py - cell * .47);
  }
  if (performance.now() < flashUntil) { ctx.fillStyle = '#facc1545'; ctx.fillRect(0, 0, size, size); }
}
