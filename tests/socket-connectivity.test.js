const test = require('node:test');
const assert = require('node:assert/strict');
const { io: createClient } = require('socket.io-client');
const { createServer } = require('../server/app');

function waitForEvent(client, event, predicate, timeoutMs = 2_000) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => { client.off(event, listener); reject(new Error(`Timed out waiting for ${event}`)); }, timeoutMs);
    const listener = (payload) => {
      if (!predicate(payload)) return;
      clearTimeout(timeout);
      client.off(event, listener);
      resolve(payload);
    };
    client.on(event, listener);
  });
}

test('Socket.IO client creates a room, starts solo practice, and receives authoritative movement', async (t) => {
  const { httpServer, io } = createServer();
  await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
  const { port } = httpServer.address();
  t.after(() => new Promise((resolve) => io.close(() => httpServer.close(resolve))));

  const client = createClient(`http://127.0.0.1:${port}`, { transports: ['websocket'] });
  t.after(() => client.close());
  await waitForEvent(client, 'connection:ready', () => true);
  const created = await new Promise((resolve) => client.emit('room:create', { username: 'Alpha' }, resolve));
  assert.match(created.code, /^[A-Z]{6}$/);

  const started = new Promise((resolve) => client.emit('round:start', { swapIntervalMs: 5000 }, resolve));
  const startState = await waitForEvent(client, 'room:state', (state) => state.status === 'playing');
  assert.deepEqual(await started, {});
  assert.equal(startState.swapIntervalMs, 5000);
  const initialX = startState.players[0].x;
  client.emit('player:input', { right: true });
  const movedState = await waitForEvent(client, 'room:state', (state) => state.players[0].x > initialX);
  assert.ok(movedState.players[0].x > initialX);
});

