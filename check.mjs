// Self-check for race.js: node check.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ctx = vm.createContext({ crypto });
vm.runInContext(readFileSync(new URL('./race.js', import.meta.url), 'utf8'), ctx);
const { makeRace, sample } = ctx;

for (let r = 0; r < 300; r++) {
  const n = 2 + (r % 49), d = [15, 25, 40, 60][r % 4];
  const { boats, winner, endTime } = makeRace(Array.from({ length: n }, (_, i) => 'P' + i), d);
  const best = Math.min(...boats.map((b) => b.T));
  assert.equal(boats[winner].T, best, 'winner finishes first');
  assert.equal(boats.filter((b) => b.T === best).length, 1, 'no tie for first');
  for (const b of boats) {
    for (let s = 1; s < b.table.length; s++) assert.ok(b.table[s] >= b.table[s - 1], 'never rows backwards');
    assert.ok(sample(b.table, b.T - 0.1) < 1, 'not across before T');
    assert.ok(sample(b.table, b.T + 0.1) >= 1, 'across after T');
    assert.ok(b.T < endTime);
  }
}

const N = 20000, wins = [0, 0, 0];
for (let r = 0; r < N; r++) wins[makeRace(['a', 'b', 'c'], 15).winner]++;
wins.forEach((w) => assert.ok(Math.abs(w / N - 1 / 3) < 0.02, `unfair: ${wins}`));
console.log('ok', wins);
