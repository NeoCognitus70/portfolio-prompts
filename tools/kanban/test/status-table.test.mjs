import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseBacklog, riskBlock } from '../lib/adapters.mjs';

const TEXT = readFileSync(
  join(import.meta.dirname, 'fixtures', 'status-table', 'docs', 'backlog.md'),
  'utf8',
).replace(/\r\n/g, '\n');

const parse = (text) => parseBacklog(text, 'status-table');
const byId = (text) => Object.fromEntries(parse(text).tickets.map((t) => [t.id, t]));

/** Replace exactly one occurrence, so a changed fixture cannot make a control pass vacuously. */
function edit(from, to) {
  assert.equal(TEXT.split(from).length, 2, `fixture must contain exactly one: ${from}`);
  return TEXT.replace(from, () => to);
}

test('statusTable: reads every item once, from any layout, by column name', () => {
  assert.deepEqual(Object.keys(byId(TEXT)).sort(), [
    'ITEM-001', 'ITEM-002', 'ITEM-003', 'ITEM-004-NEW', 'ITEM-005', 'ITEM-006', 'MIG-01',
  ]);
  assert.equal(parse(TEXT).graphDerived, false);
});

test('statusTable: Open is Backlog, not Ready; In Progress and Resolved map across', () => {
  const t = byId(TEXT);
  assert.equal(t['ITEM-001'].status, 'Backlog');
  assert.equal(t['ITEM-002'].status, 'In Progress');
  assert.equal(t['MIG-01'].status, 'Done');
});

test('statusTable: title, priority and stack come from the named columns', () => {
  const t = byId(TEXT)['ITEM-001'];
  assert.equal(t.title, 'Accept `a | b` as input'); // an escaped pipe is not a cell break
  assert.equal(t.priority, 'MEDIUM');
  assert.equal(t.type, 'Python');
});

test('statusTable: an item listed twice keeps the fuller working row', () => {
  assert.equal(byId(TEXT)['MIG-01'].priority, 'HIGH'); // the archive row has no priority
});

test('statusTable: an item with only a detail record is read from it', () => {
  const t = byId(TEXT)['ITEM-003'];
  assert.equal(t.title, 'Decouple the console output');
  assert.equal(t.status, 'Done');
  assert.equal(t.priority, 'MEDIUM');
  assert.equal(t.type, 'TypeScript');
});

test('statusTable: CRLF input gives the same tickets', () => {
  assert.deepEqual(parse(TEXT.replace(/\n/g, '\r\n')), parse(TEXT));
});

const FAILURES = [
  ['an unknown status', '| R1 | Medium | Open |', '| R1 | Medium | Started |', /ITEM-001.*unknown status 'Started'/],
  ['a row with a missing cell', '| ITEM-002 | W-02 | Split', '| ITEM-002 | Split', /ITEM-002.*7 cells.*8/],
  ['a row whose first cell is not an id', '| ITEM-005 | Add', '| ITEM 005 | Add', /'ITEM 005' is not an item id/],
  ['an empty title', '| Add a formatter |', '| |', /ITEM-005.*no title/],
  ['two rows that disagree', '| High | Resolved | DR-001 |', '| High | Open | DR-001 |', /MIG-01.*Open.*Resolved/],
  ['a detail record that disagrees with its row', '| R2 | Low | In Progress |', '| R2 | Low | Resolved |', /ITEM-002.*Resolved.*In Progress/],
  ['a detail-only item with no status', '**Status:** Resolved 2026-05-19; delivered with MIG-01\n', '', /ITEM-003.*no status/],
  ['a Summary count that differs', '| Open | 1 |', '| Open | 2 |', /Summary.*Open.*2.*1/],
  ['a Summary total that differs', '| **Total** | **7** |', '| **Total** | **8** |', /Summary.*Total.*8.*7/],
  ['a missing Summary table', '| Status | Count |', '| State | Count |', /no Summary table/],
  ['an item table with no way to tell status', '| Stack(s) | Resolved | Notes |', '| Stack(s) | When | Notes |', /neither a Status nor a Resolved column/],
];

for (const [name, from, to, expected] of FAILURES) {
  test(`statusTable: fails on ${name}`, () => {
    assert.throws(() => parse(edit(from, to)), expected);
  });
}

test('statusTable: reports every problem at once', () => {
  const text = edit('| Add a formatter |', '| |').replace('| R1 | Medium | Open |', '| R1 | Medium | Started |');
  assert.throws(() => parse(text), (e) => /ITEM-005/.test(e.message) && /ITEM-001/.test(e.message));
});

const UNSCORED = `### LOW Priority

#### Risk AUTH-084: Assert readiness — Score: n/a

**Status:** RECORDED
`;

test("riskBlock: 'Score: n/a' makes an unscored card whose band comes from the heading", () => {
  const cards = riskBlock(UNSCORED);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].id, 'AUTH-084');
  assert.equal(cards[0].title, 'Assert readiness');
  assert.equal(cards[0].priority, 'LOW');
  assert.equal(cards[0].status, 'Parked');
  assert.ok(!('score' in cards[0]));
  // Leaving the marker out is not a way to say "unscored": it is reported (PP-44).
  assert.throws(() => riskBlock(`${UNSCORED}\n#### Risk AUTH-085: No score marker\n`), /AUTH-085/);
});

test('riskBlock: an unscored item outside a band heading has no priority', () => {
  const [card] = riskBlock('### Resolved Risks\n\n#### Risk AS-12: Clear the advisory — Score: n/a\n');
  assert.equal(card.status, 'Done');
  assert.ok(!('priority' in card) && !('score' in card));
});
