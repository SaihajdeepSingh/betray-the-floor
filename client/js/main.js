import { socket, send } from './socket.js';
import { attachInput, attachTouchControls } from './input.js';
import { render, syncPlayerMotion, triggerSwapFlash } from './renderer.js';
import { $, showMessage, renderPlayers } from './ui.js';
import { formatCountdown } from './game.js';

let state = null;
let lastSwapCount = null;
let swapConfirmationUntil = 0;
let muted = false;
let currentInput = {};
const canvas = $('#arena');
const swapInterval = $('#swap-interval');

function swapMessage(playersAlive) {
  if (state.status === 'lobby') return `Every ${Number(swapInterval.value) / 1000}s selected`;
  if (state.status !== 'playing') return formatCountdown(state.nextSwapAt);
  if (Date.now() < swapConfirmationUntil) return 'Positions swapped!';
  if (playersAlive < 2) return 'Swap needs 2 survivors';
  return formatCountdown(state.nextSwapAt);
}

function update() {
  if (!state) return;
  const host = state.hostId === socket.id;
  const playersAlive = state.players.filter((player) => player.alive).length;
  $('#code-display').textContent = state.code;
  $('#phase-label').textContent = state.status === 'lobby' ? 'Briefing room' : state.status === 'playing' ? 'Floor integrity failing' : state.status === 'matchOver' ? 'Match complete' : 'Round complete';
  $('#swap-countdown').textContent = swapMessage(playersAlive);
  $('#alive-count').textContent = `${playersAlive}/${state.players.length} ONLINE`;
  renderPlayers(state);
  $('#host-controls').classList.toggle('hidden', !host || state.status !== 'lobby');

  const overlay = $('#overlay');
  if (state.status === 'lobby') {
    const solo = state.players.length === 1;
    $('#overlay-title').textContent = solo ? 'Solo practice ready' : 'Room ready';
    $('#overlay-detail').textContent = host ? `Choose a swap cadence, then launch ${solo ? 'a practice run. Swaps need two survivors.' : 'the round.'}` : 'The host is configuring the next round.';
    $('#play-again').classList.add('hidden');
    overlay.classList.remove('hidden');
  } else if (state.status === 'roundOver' || state.status === 'matchOver') {
    const winner = state.players.find((player) => player.id === (state.matchWinnerId || state.roundWinnerId));
    $('#overlay-title').textContent = winner ? `${winner.username} wins` : 'Arena draw';
    $('#overlay-detail').textContent = state.status === 'matchOver' ? `${winner.username} reached three points.` : state.players.length === 1 ? 'Practice run ended. Recalibrate and go again.' : 'The floor took everyone at once.';
    $('#play-again').classList.toggle('hidden', !host);
    overlay.classList.remove('hidden');
  } else overlay.classList.add('hidden');
}

function draw(frameAt) {
  if (state) render(canvas, state, socket.id, frameAt);
  window.requestAnimationFrame(draw);
}

function enterGame() { $('#menu').classList.add('hidden'); $('#game').classList.remove('hidden'); canvas.focus(); }
function returnToMenu(message) { state = null; currentInput = {}; lastSwapCount = null; syncPlayerMotion({ status: 'lobby' }); $('#game').classList.add('hidden'); $('#menu').classList.remove('hidden'); showMessage(message); }
async function create() { const result = await send('room:create', { username: $('#username').value }); if (result.error) return showMessage(result.error); enterGame(); }
async function join() { const result = await send('room:join', { username: $('#username').value, code: $('#room-code').value }); if (result.error) return showMessage(result.error); enterGame(); }

$('#create-room').onclick = create;
$('#join-room').onclick = join;
$('#room-code').addEventListener('input', (event) => { event.target.value = event.target.value.toUpperCase().replace(/[^A-Z]/g, ''); });
swapInterval.addEventListener('change', update);
$('#start-round').onclick = async () => { const result = await send('round:start', { swapIntervalMs: Number(swapInterval.value) }); if (result.error) alert(result.error); };
$('#play-again').onclick = async () => { const result = await send('round:restart'); if (result.error) alert(result.error); };
$('#mute').onclick = () => { muted = !muted; $('#mute').textContent = muted ? '×' : '♪'; };

attachInput((input) => {
  currentInput = input;
  const keys = Object.keys(input);
  const indicator = $('#input-status');
  indicator.textContent = keys.length ? `Input live // ${keys.join(' + ')}` : 'Controls armed — WASD, arrows, or touch D-pad';
  indicator.classList.toggle('is-moving', keys.length > 0);
  socket.emit('player:input', input);
});
attachTouchControls($('#touch-controls'));
setInterval(() => { if (state?.status === 'playing') socket.emit('player:input', currentInput); }, 50);
socket.on('room:state', (next) => {
  const shouldSyncSwapSelect = next.status === 'lobby' && (state?.status !== 'lobby' || state?.swapIntervalMs !== next.swapIntervalMs);
  const startedRound = state?.status !== 'playing' && next.status === 'playing';
  const didSwap = next.status === 'playing' && lastSwapCount !== null && next.swapCount > lastSwapCount;
  if (shouldSyncSwapSelect) swapInterval.value = String(next.swapIntervalMs || 15000);
  if (didSwap) { triggerSwapFlash(); swapConfirmationUntil = Date.now() + 1300; }
  lastSwapCount = next.swapCount ?? 0;
  syncPlayerMotion(next, { teleport: startedRound || didSwap });
  state = next;
  update();
});
socket.on('disconnect', () => { if (state) returnToMenu('Connection lost. Create or join a room again.'); });
socket.on('connect_error', () => showMessage('Unable to reach game server.'));
setInterval(update, 200);
window.requestAnimationFrame(draw);
