import assert from 'node:assert/strict';
import {once} from 'node:events';
import {test} from 'node:test';
import {createGameServer} from './server.mjs';

test('validates guesses, scores misses, and reveals only at the end of a round', async t => {
  const vector = [1, 0];
  let calls = 0;
  const server = createGameServer({
    key: 'test signing key for game round state',
    answers: [['연못'], ['바위']],
    vectors: [vector, vector],
    embed: async word => {
      calls++;
      if (word === '일시중단') throw Error('Mock model failure');
      return vector;
    },
  }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}/guess`;
  const send = (word, attempt, puzzle = 0) => fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({puzzle, word, attempt}),
  });
  assert.equal((await send('?', null)).status, 400);
  assert.equal((await send('연못', null, -1)).status, 400);
  assert.deepEqual(await (await send('연 못', null)).json(), {correct: true, answer: '연못'});
  assert.equal(calls, 0);

  const first = await (await send('호수', null)).json();
  assert.equal(first.heat, '뜨거움');
  assert.equal(first.answer, undefined);
  assert.equal((await send('호수', first.attempt)).status, 409);
  assert.equal((await send('저수지', first.attempt.replace(/\..*/, '.bad'))).status, 409);
  assert.equal((await send('저수지', first.attempt, 1)).status, 409);
  assert.equal((await send('일시중단', first.attempt)).status, 503);
  const second = await (await send('저수지', first.attempt)).json();
  assert.equal(second.answer, undefined);
  assert.deepEqual(await (await send('기차', second.attempt)).json(), {correct: false, heat: '뜨거움', answer: '연못'});
});

test('validates noun hints and keeps custom answers out of the response until revealed', async t => {
  const server = createGameServer({
    key: 'test signing key for game round state',
    answers: [['연못']],
    vectors: [[1, 0]],
    embed: async () => [1, 0],
    classify: async hints => hints.map(hint => hint !== '달리다'),
  }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}`;
  const send = (path, body) => fetch(url + path, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body),
  });
  const answer = '신발';
  assert.equal((await send('/round', {answer, hints: ['운동', '달리기', '신발']})).status, 400);
  const rejected = await send('/round', {answer, hints: ['운동', '달리다', '끈']});
  assert.equal(rejected.status, 422);
  assert.deepEqual(await rejected.json(), {invalid: [2]});
  const created = await send('/round', {answer, hints: ['운동', '달리기', '끈']});
  assert.equal(created.status, 201);
  const {round, answer: leaked} = await created.json();
  assert.equal(leaked, undefined);
  assert.equal(Buffer.from(round, 'base64url').includes(answer), false);
  assert.equal((await send('/guess', {round: 'broken', word: '우산'})).status, 410);
  const miss = await (await send('/guess', {round, word: '운동'})).json();
  assert.equal(miss.heat, '뜨거움');
  assert.equal(miss.answer, undefined);
  assert.deepEqual(await (await send('/guess', {round, word: answer, attempt: miss.attempt})).json(), {correct: true, answer});
});
