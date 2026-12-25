// Runs the real game rules in Node with a pretend canvas. No drawing is checked here.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8');
const html = read('index.html'), scripts = [...html.matchAll(/<script src="(js\/\w+\.js)/g)].map(m => m[1]);

function load() {
  const g = new Proxy({}, { get: (t, k) => k in t ? t[k] : () => ({ data: new Uint8ClampedArray(4) }), set: (t, k, v) => (t[k] = v, true) });
  const box = { console, document: { createElement: () => ({ getContext: () => g }) }, addEventListener() {}, navigator: { getGamepads: () => [] },
    ImageData: class { constructor(data) { this.data = data; } } };
  vm.createContext(box);
  for (const s of scripts.filter(s => !/main|render/.test(s))) vm.runInContext(read(s), box, { filename: s });
  vm.runInContext('for (const k in CATS) buildCat(k)', box);
  return code => vm.runInContext(code, box);
}

test('every script in the page exists and parses', () => {
  assert.equal(scripts.length, 12);
  for (const s of scripts) { assert.ok(existsSync(new URL(s, root)), s); new vm.Script(read(s)); }
});

// A simple player: line up with the nearest foe and swipe, otherwise walk right.
const BOT = `(stage, cat) => {
  newGame([{ cat, dev: 'kbA' }], 0, stage);
  const p = Gm.players[0]; let n = 0;
  for (; n < 60 * 60 * 15 && !Gm.won; n++) {
    p.lives = 9; p.hp = Math.max(p.hp, 60);
    const foe = Gm.foes.filter(e => !e.ko && e.st !== 'dead').sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
    // Every ten seconds step back to mid-screen: a gull hovers out of reach at the edge while a cat stands under it.
    const back = foe && n % 600 > 450, d = { ...NONE }, dx = back ? Gm.cam + W / 2 - p.x : foe ? foe.x - p.x : 999, dz = foe ? foe.z - p.z : 0;
    if (!foe || Math.abs(dx) > 40) d[dx > 0 ? 'r' : 'l'] = 1; else if (Math.sign(dx) !== p.face) d[dx > 0 ? 'r' : 'l'] = 1;
    if (Math.abs(dz) > 5) d[dz > 0 ? 'd' : 'u'] = 1;
    const press = { ...NONE, atk: foe && Math.abs(dx) < 60 && Math.abs(dz) < 10 && n % 8 === 0 ? 1 : 0, jmp: foe && foe.y > 40 && Math.abs(dx) < 60 && n % 40 === 0 ? 1 : 0 };
    IN.dev = { kbA: { h: { ...d, ...(press.atk ? { atk: 1 } : {}) }, p: press, x: d.r - d.l, y: d.d - d.u } };
    stepGame();
    if (![p.x, p.y, p.z, p.hp, Gm.cam].every(Number.isFinite)) throw Error('bad number at tick ' + n);
  }
  return { won: Gm.won > 0, wave: Gm.wave, minutes: +(n / 3600).toFixed(1) };
}`;
for (const [stage, cat] of [[0, 'mo'], [1, 'mews'], [2, 'joe']])
  test(`stage ${stage + 1} can be finished with ${cat}`, t => {
    const r = load()(BOT)(stage, cat);
    t.diagnostic(JSON.stringify(r)); assert.ok(r.won, JSON.stringify(r));
  });
