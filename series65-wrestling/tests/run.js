/* Engine tests: node tests/run.js */
const path = require('path');
const assert = require('assert');
const root = path.join(__dirname, '..');
global.window = global;
const mem = {};
global.localStorage = { getItem: (k) => mem[k] || null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } };
const files = ['config/exam', 'config/roster', 'data/q_econ', 'data/q_econ2', 'data/q_veh', 'data/q_veh2', 'data/q_rec', 'data/q_rec2', 'data/q_law', 'data/q_law2', 'data/notes',
  'engine/store', 'engine/validate', 'engine/generators', 'engine/bank', 'engine/learning', 'engine/game', 'engine/modes'];
files.forEach((f) => require(path.join(root, 'js', f + '.js')));

let passed = 0;
function test(name, fn) { try { fn(); passed++; console.log('  ✓', name); } catch (e) { console.error('  ✗', name, '\n    ', e.message); process.exitCode = 1; } }

S65.Store.init();
S65.Bank.build();
const E = S65.EXAM;

console.log('Question bank');
test('every built-in question validates', () => assert.deepStrictEqual(S65.Bank.health.invalid, []));
test('ids unique and bank is substantial', () => { assert.strictEqual(new Set(S65.Bank.all.map((q) => q.id)).size, S65.Bank.all.length); assert(S65.Bank.all.length >= 300); });
test('each domain can fill its blueprint share from static items', () => { for (const d of E.domains) assert(S65.Bank.byDomain[d.id].length >= d.items + 3, d.id); });
test('answer keys are spread across positions', () => { const c = [0, 0, 0, 0]; S65.Bank.all.forEach((q) => c[q.answer]++); c.forEach((n) => assert(n > S65.Bank.all.length * 0.15)); });
test('most concepts have at least two questions (rematch needs alternates)', () => {
  const counts = Object.values(S65.Bank.byConcept).map((l) => l.length);
  assert(counts.filter((n) => n >= 2).length / counts.length >= 0.95);
});
test('validator rejects bad items', () => {
  assert(S65.Validate.validateQuestion({ id: 'x', domain: 'ECON', topic: 't', concept: 'c', difficulty: 2, stem: 'A long enough stem?', choices: ['a', 'a', 'b', 'c'], answer: 0, explanation: 'Explanation long enough here.' }).length);
  assert(S65.Validate.validateQuestion({ id: 'x', domain: 'NOPE', topic: 't', concept: 'c', difficulty: 2, stem: 'A long enough stem?', choices: ['a', 'b', 'All of the above', 'c'], answer: 4, explanation: 'short' }).length >= 3);
});
test('shuffled presentation keeps the same correct answer text', () => {
  for (const q of S65.Bank.all) { const p = S65.Bank.present(q, 12345); assert.strictEqual(p.choices[p.answer], q.choices[q.answer], q.id); }
});

console.log('Generators');
test('2,000 generated items per template all validate and key correctly', () => {
  for (const k of S65.Gen.keys) for (let s = 1; s <= 2000; s++) { const q = S65.Gen.generate(k, s); assert.deepStrictEqual(S65.Validate.validateQuestion(q), [], `${k}#${s}`); }
});
test('generator math spot checks', () => {
  // TEY: find a seed and verify against formula parsed from the stem
  for (let s = 1; s < 50; s++) {
    const q = S65.Gen.generate('tax-equivalent-yield', s);
    const t = Number(q.stem.match(/(\d+)% federal/)[1]) / 100; const m = Number(q.stem.match(/yielding ([\d.]+)%/)[1]);
    assert.strictEqual(q.choices[q.answer], `${(m / (1 - t)).toFixed(2)}%`);
    const c = S65.Gen.generate('current-yield', s);
    const cp = Number(c.stem.match(/A ([\d.]+)% corporate/)[1]); const pr = Number(c.stem.match(/\$([\d,]+)\./)[1].replace(',', ''));
    assert.strictEqual(c.choices[c.answer], `${((cp * 10) / pr * 100).toFixed(2)}%`);
  }
});

console.log('Spaced repetition & mastery');
test('correct answers lengthen intervals; misses reset and queue a rematch', () => {
  const q = S65.Bank.all[0];
  S65.Learn.record(q, true, 5000); const i1 = S65.Learn.item(q.srsKey).interval;
  S65.Learn.record(q, true, 5000); const i2 = S65.Learn.item(q.srsKey).interval;
  assert(i2 > i1);
  S65.Learn.record(q, false, 5000);
  assert.strictEqual(S65.Learn.item(q.srsKey).interval, 0);
  assert(S65.Store.state.rematch[q.concept]);
});
test('rematch serves a different question on the same concept', () => {
  const q = S65.Bank.all.find((x) => S65.Bank.byConcept[x.concept].length >= 2);
  S65.Learn.record(q, false, 1000);
  const r = S65.Learn.pickRematch(50).find((x) => x.concept === q.concept);
  assert(r && r.srsKey !== q.srsKey && r.concept === q.concept);
});
test('mastery stays near 50% with little data (shrinkage)', () => {
  const m = S65.Learn.domainStats('VEH').mastery; assert(m > 0.3 && m < 0.7);
});
test('adaptive picker returns requested count without duplicates', () => {
  const qs = S65.Learn.pick({ count: 25 });
  assert.strictEqual(qs.length, 25);
  assert.strictEqual(new Set(qs.map((q) => q.id)).size, 25);
});

console.log('Exam simulator');
test('exam form matches blueprint: 140 items, 130 scored, 10 pretest', () => {
  const f = S65.Learn.buildExam(42);
  assert.strictEqual(f.items.length, E.scoredItems + E.pretestItems);
  assert.strictEqual(f.items.filter((q) => q.pretest).length, E.pretestItems);
  for (const d of E.domains) assert.strictEqual(f.items.filter((q) => q.domain === d.id && !q.pretest).length, d.items, d.id);
  assert.strictEqual(new Set(f.items.map((q) => q.id)).size, f.items.length);
  assert.deepStrictEqual(f.notes, []);
});
test('scoring uses 92/130 and ignores pretest items', () => {
  const f = S65.Learn.buildExam(7);
  const scored = f.items.filter((q) => !q.pretest);
  const mk = (n) => f.items.map((q) => ({ q, chosen: q.pretest ? (q.answer + 1) % 4 : scored.indexOf(q) < n ? q.answer : (q.answer + 1) % 4 }));
  assert.strictEqual(S65.Learn.scoreExam(mk(92)).passed, true);
  assert.strictEqual(S65.Learn.scoreExam(mk(91)).passed, false);
  assert.strictEqual(S65.Learn.scoreExam(mk(92)).correct, 92);
});
test('consecutive forms prefer fresh items', () => {
  const a = S65.Learn.buildExam(100);
  a.items.forEach((q) => { if (!q.generated) { const it = S65.Learn.item(q.srsKey); it.seen++; it.lastExam = Date.now(); it.last = Date.now(); } });
  const b = S65.Learn.buildExam(200);
  const aIds = new Set(a.items.filter((q) => !q.generated).map((q) => q.id));
  const overlap = b.items.filter((q) => aIds.has(q.id)).length;
  const minPossible = E.domains.reduce((acc, d) => acc + Math.max(0, 2 * (d.items + 3) - S65.Bank.byDomain[d.id].length), 0);
  assert(overlap <= minPossible + 25, `overlap ${overlap}`);
});

console.log('Championship progression');
test('titles require mastery, in order, and the final title needs 3 consecutive 85% exams', () => {
  S65.Store.reset(); S65.Bank.build();
  const G = S65.Game;
  // Strong practice in every domain
  for (let round = 0; round < 70; round++) for (const d of E.domains) { const q = S65.Bank.byDomain[d.id][round % S65.Bank.byDomain[d.id].length]; G.onAnswer(q, round % 10 !== 0, { ms: 4000 }); }
  G.checkRanks();
  assert.strictEqual(G.RANKS[G.rankIndex()].id, 'main', 'should reach Main Event Superstar from practice alone');
  const exam = (pct, dom = pct) => ({ date: Date.now(), seed: Math.random(), correct: Math.round(130 * pct), scored: 130, pct, passed: pct >= 92 / 130, complete: true, official: true,
    per: Object.fromEntries(E.domains.map((d) => [d.id, { c: Math.round(d.items * dom), t: d.items }])) });
  const s = S65.Store.state;
  s.exams.push(exam(0.82)); G.checkRanks();
  assert.strictEqual(G.RANKS[G.rankIndex()].id, 'world');
  s.exams.push(exam(0.9), exam(0.88)); G.checkRanks();
  assert.notStrictEqual(G.RANKS[G.rankIndex()].id, 'undisputed', 'only 2 at 85%+ so far');
  s.exams.push(exam(0.9, 0.7)); G.checkRanks(); // weak domain breaks run
  s.exams.push(exam(0.9), exam(0.86)); G.checkRanks();
  assert.notStrictEqual(G.RANKS[G.rankIndex()].id, 'undisputed', 'run was reset by weak-domain exam');
  s.exams.push(exam(0.87)); G.checkRanks();
  assert.strictEqual(G.RANKS[G.rankIndex()].id, 'undisputed');
});
test('interrupted exams do not count toward the title run', () => {
  S65.Store.reset(); const s = S65.Store.state; const G = S65.Game;
  for (const k of ['rookie', 'mdc', 'ic', 'us', 'main', 'world']) s.belts[k] = 1;
  const e = (official) => ({ seed: Math.random(), pct: 0.9, complete: true, official, per: { ECON: { c: 20, t: 20 } } });
  s.exams.push(e(true), e(false), e(true)); G.checkRanks();
  assert(!s.belts.undisputed);
});
test('economy never goes negative and shop rejects unaffordable purchases', () => {
  S65.Store.reset(); assert.strictEqual(S65.Game.buy('belt-diamond'), false); assert.strictEqual(S65.Store.state.bills, 0);
  S65.Game.award(3000); assert(S65.Game.buy('belt-diamond')); assert.strictEqual(S65.Store.state.bills, 500); assert.strictEqual(S65.Store.state.equipped.belt, 'belt-diamond');
});

console.log('Modes');
test('every mode sets up and produces a valid first question', () => {
  S65.Store.reset(); S65.Bank.build();
  S65.Learn.record(S65.Bank.all[3], false, 1000);
  for (const k of S65.MODE_ORDER) {
    const M = S65.MODES[k];
    const s = M.setup({});
    const q = M.next(s);
    assert(q, k);
    assert.deepStrictEqual(S65.Validate.validateQuestion(q), [], k);
    M.answer(s, true); M.hud(s); M.finish(s);
  }
});
test('battle royal ends after 30 eliminations or 4 misses', () => {
  const M = S65.MODES.rumble; let s = M.setup();
  for (let i = 0; i < 30; i++) { M.next(s); M.answer(s, true); }
  assert(M.next(s) === null && M.finish(s).win);
  s = M.setup(); for (let i = 0; i < 4; i++) { M.next(s); M.answer(s, false); }
  assert(M.next(s) === null && !M.finish(s).win);
});

console.log(`\n${passed} passed${process.exitCode ? ', some FAILED' : ''}`);
