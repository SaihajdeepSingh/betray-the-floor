import { socket, send } from './socket.js';
import { attachInput, attachTouchControls } from './input.js';
import { render, triggerSwapFlash } from './renderer.js';
import { $, showMessage, renderPlayers } from './ui.js';
import { formatCountdown } from './game.js';

let state = null;
let lastSwapAt = null;
let muted = false;
let currentInput = {};
const canvas = $('#arena');
const swapInterval = $('#swap-interval');

function update() {
  if (!state) return;
  const host = state.hostId === socket.id;
  const playersAlive = state.players.filter((player) => player.alive).length;
  $('#code-display').textContent = state.code;
  $('#phase-label').textContent = state.status === 'lobby' ? 'Briefing room' : state.status === 'playing' ? 'Floor integrity failing' : state.status === 'matchOver' ? 'Match complete' : 'Round complete';
  $('#swap-countdown').textContent = state.status === 'lobby' ? `${state.players.length} player${state.players.length === 1 ? '' : 's'} ready` : formatCountdown(state.nextSwapAt);
  $('#alive-count').textContent = `${playersAlive}/${state.players.length} ONLINE`;
  if (state.status === 'lobby') swapInterval.value = String(state.swapIntervalMs || 15000);
  renderPlayers(state);
  render(canvas, state, socket.id);
  $('#host-controls').classList.toggle('hidden', !host || state.status !== 'lobby');

  const overlay = $('#overlay');
  if (state.status === 'lobby') {
    const solo = state.players.length === 1;
    $('#overlay-title').textContent = solo ? 'Solo practice ready' : 'Room ready';
    $('#overlay-detail').textContent = host ? `Set the swap cadence, then launch ${solo ? 'a practice run' : 'the round'}.` : 'The host is configuring the next round.';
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

function enterGame() { $('#menu').classList.add('hidden'); $('#game').classList.remove('hidden'); canvas.focus(); }
function returnToMenu(message) { state = null; currentInput = {}; $('#game').classList.add('hidden'); $('#menu').classList.remove('hidden'); showMessage(message); }
async function create() { const result = await send('room:create', { username: $('#username').value }); if (result.error) return showMessage(result.error); enterGame(); }
async function join() { const result = await send('room:join', { username: $('#username').value, code: $('#room-code').value }); if (result.error) return showMessage(result.error); enterGame(); }

$('#create-room').onclick = create;
$('#join-room').onclick = join;
$('#room-code').addEventListener('input', (event) => { event.target.value = event.target.value.toUpperCase().replace(/[^A-Z]/g, ''); });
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
socket.on('room:state', (next) => { if (lastSwapAt && next.nextSwapAt !== lastSwapAt && next.status === 'playing') triggerSwapFlash(); lastSwapAt = next.nextSwapAt; state = next; update(); });
socket.on('disconnect', () => { if (state) returnToMenu('Connection lost. Create or join a room again.'); });
socket.on('connect_error', () => showMessage('Unable to reach game server.'));
setInterval(update, 200);
