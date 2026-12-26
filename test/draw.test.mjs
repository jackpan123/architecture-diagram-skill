import assert from 'node:assert/strict';
import { test } from 'node:test';

import { arrange, check, draw, textWidth } from '../skills/architecture-diagram-svg/scripts/draw.mjs';

let seed = 7;
const rand = (n) => ((seed = (seed * 48271) % 2147483647), seed % n);

function system() {
  const rows = Array.from({ length: 2 + rand(4) }, (_, r) => ({ name: `Row ${r}`, parts: Array.from({ length: 1 + rand(4) }, (_, c) => ({ id: `p${r}${c}`, name: ['Web app', 'Payment service', 'Database', 'Background worker'][rand(4)], does: rand(2) ? 'keeps every order for a year' : undefined })) }));
  const ids = rows.flatMap((r) => r.parts.map((p) => p.id));
  const steps = Array.from({ length: 1 + rand(12) }, () => { const from = rand(ids.length); return { from: ids[from], to: ids[(from + 1 + rand(ids.length - 1)) % ids.length], text: 'Sends it on' }; });
  return { title: 'A test', rows, steps };
}

test('400 random systems: nothing leaves the page, no line runs through a box, no numbers overlap', () => {
  let drawn = 0, covered = 0;
  for (let i = 0; i < 400; i++) {
    const data = system();
    if (data.rows.flatMap((r) => r.parts).length < 2) continue;
    assert.deepEqual(check(data), []);
    const plan = arrange(data);
    if (plan.faults.length) continue;
    drawn++;
    if (plan.covered) covered++;
    for (const s of plan.pieces) {
      assert.ok(s.x1 === s.x2 || s.y1 === s.y2, 'lines are straight');
      assert.ok(Math.max(s.x1, s.x2) < 1190 && Math.min(s.x1, s.x2) > 150);
      for (const b of plan.boxes) {
        const inside = Math.max(s.x1, s.x2) > b.x + 1 && Math.min(s.x1, s.x2) < b.x + b.w - 1 && Math.max(s.y1, s.y2) > b.y + 1 && Math.min(s.y1, s.y2) < b.y + b.h - 1;
        assert.ok(!inside, `system ${i}: a line runs through ${b.part.id}`);
      }
    }
    const badges = plan.lines.map((l) => l.badge);
    badges.forEach((a, k) => badges.slice(k + 1).forEach((b) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 21, `system ${i}: numbers overlap`)));
    for (const a of plan.boxes) for (const b of plan.boxes) if (a !== b) assert.ok(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y);
  }
  console.log(`${drawn} drawn, ${covered} with a shared piece of line`);
  assert.ok(drawn > 300);
  assert.ok(covered <= drawn * 0.03);
});

test('text from the user cannot break the file', () => {
  const { svg } = draw({ title: 'A <script> & "more"', rows: [{ parts: [{ id: 'a', name: '<b>' }] }, { parts: [{ id: 'b', name: 'B & C' }] }], steps: [{ from: 'a', to: 'b', text: '</text><script>' }] });
  assert.ok(!svg.includes('<script>'));
});

test('faults are named', () => {
  const faults = check({ title: '', color: 'red', rows: [{ parts: [{ id: 'a', name: 'A', kind: 'x' }] }, { parts: [{ id: 'a', name: 'x'.repeat(40) }] }], steps: [{ from: 'a', to: 'z', text: 'hi' }] }).join('\n');
  for (const word of ['title is missing', 'color looks like', 'kind is one of', 'Two parts', 'limit is 28', 'no part has the id "z"']) assert.ok(faults.includes(word), word);
});

test('letters are measured', () => assert.ok(textWidth('WWW', 10) > textWidth('iii', 10)));
