const test = require('node:test');
const assert = require('node:assert/strict');
const { GameRoom } = require('../server/game/GameRoom');
const { RoomManager } = require('../server/rooms/RoomManager');

test('room manager creates a six-letter room and rejects invalid joins', () => {
  const manager = new RoomManager(); const created = manager.create('a', 'Alpha');
  const unknownCode = created.room.code === 'ZZZZZZ' ? 'YYYYYY' : 'ZZZZZZ';
  assert.match(created.room.code, /^[A-Z]{6}$/); assert.equal(manager.join('ABC123', 'b', 'Beta').error, 'Enter the six-letter room code.'); assert.equal(manager.join('NOPE', 'b', 'Beta').error, 'Enter the six-letter room code.'); assert.equal(manager.join(unknownCode, 'b', 'Beta').error, 'Room not found. Check the six-letter room code.');
});
test('room enforces unique names and four-player cap', () => {
  const room = new GameRoom('ABC123', 'a'); assert.ok(room.addPlayer('a', 'Alpha').player);
  assert.ok(room.addPlayer('b', 'alpha').error); room.addPlayer('b', 'Beta');room.addPlayer('c', 'Gamma');room.addPlayer('d', 'Delta');
  assert.equal(room.addPlayer('e', 'Extra').error, 'This room is full.');
});
test('host may start solo practice while non-host is rejected', () => {
  const room = new GameRoom('ABC123','a');room.addPlayer('a','Alpha');assert.deepEqual(room.startRound('a'),{});assert.equal(room.status,'playing');
  room.addPlayer('b','Beta');assert.ok(room.startRound('b').error);
});
test('a solo practice round stays active until the player falls', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.startRound('a');room.finishIfNeeded(1);assert.equal(room.status,'playing');room.eliminate(room.players.get('a'));room.finishIfNeeded(2);assert.equal(room.status,'roundOver');assert.equal(room.players.get('a').score,0);
});
test('host can choose an allowed swap cadence and invalid values are rejected', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');assert.deepEqual(room.startRound('a',{swapIntervalMs:10000}),{});assert.equal(room.swapIntervalMs,10000);assert.equal(room.nextSwapAt,room.roundStartedAt+10000);room.status='lobby';assert.ok(room.startRound('a',{swapIntervalMs:12345}).error);
});
test('a cracked tile collapses and eliminates its occupant', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.addPlayer('b','Beta');room.startRound('a');const player=room.players.get('a');
  player.x=4.5;player.y=4.5;room.crackTile(4,4,0);room.tick(2001);assert.equal(player.alive,false);
});
test('accepted held input changes a living player position', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.addPlayer('b','Beta');room.startRound('a');const player=room.players.get('a');const initialX=player.x;room.setInput('a',{right:true});room.tick(room.lastTickAt+100);assert.ok(player.x>initialX);
});
test('last survivor scores and simultaneous elimination draws', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.addPlayer('b','Beta');room.startRound('a');room.eliminate(room.players.get('b'));room.finishIfNeeded(1);assert.equal(room.roundWinnerId,'a');assert.equal(room.players.get('a').score,1);
  room.startRound('a');room.eliminate(room.players.get('a'));room.eliminate(room.players.get('b'));room.finishIfNeeded(2);assert.equal(room.roundWinnerId,null);assert.equal(room.status,'roundOver');
});
test('selected swap cadence executes a position exchange', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.addPlayer('b','Beta');room.startRound('a',{swapIntervalMs:5000});const due=room.nextSwapAt;const before=[...room.players.values()].map(p=>`${p.x},${p.y}`);room.tiles.clear();room.lastTickAt=due;room.tick(due);const after=[...room.players.values()].map(p=>`${p.x},${p.y}`);assert.deepEqual([...after].sort(),[...before].sort());assert.notEqual(after[0],before[0]);assert.equal(room.swapCount,1);assert.equal(room.nextSwapAt,due+5000);
});
test('starting after a completed match clears match scores', () => {
  const room=new GameRoom('ABC123','a');room.addPlayer('a','Alpha');room.addPlayer('b','Beta');room.players.get('a').score=3;room.status='matchOver';room.startRound('a');assert.equal(room.players.get('a').score,0);
});

