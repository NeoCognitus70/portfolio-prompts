/**
 * Backlog adapters: turn a project's human-authored backlog into header tickets.
 *
 * An adapter is pluggable and MUST fail loudly on a backlog it cannot parse — a
 * silently-empty board is the failure mode this whole tool exists to prevent, so
 * "parsed zero tickets" is an error, never an empty success.
 *
 * A header ticket carries only what the backlog authors:
 *   { id, title, type?, priority?, score?, phase?, blockedBy[], backlogStatus,
 *     inFlight? }
 * Body fields (description, acceptance, spec, adr, assignee) come from the
 * optional content override, never from the backlog.
 *
 * `backlogStatus` is one of Done | Parked | Ready | Backlog.
 *
 * A dialect is either GRAPH-DERIVED or PRE-CLASSIFIED:
 *   - graph-derived (auth-table): the backlog authors Done/Parked but NOT
 *     Ready/Backlog; those are recomputed from the dependency graph by
 *     derive-status.mjs. This is the shipping path.
 *   - pre-classified (risk-block, status-table): the backlog authors the whole status directly
 *     (a risk has no dependency edges, so "BLOCKED" is a human decision, not a
 *     graph property). Such an adapter emits a final `status` and the generator
 *     passes it through without graph recomputation.
 */

/** Pull every backticked `TOKEN` out of a table cell, in order. */
function backtickedIds(cell) {
  return [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
}

/**
 * auth-table (REQUIRED, the shipping dialect).
 *
 * Reads 7-column Markdown rows shaped exactly:
 *   | ID | Ticket | Type | Priority | Tier | Blocked by | Status |
 * A line is a ticket row iff its first cell is a single backticked id AND the row
 * has exactly seven cells — which keeps us clear of closure-record tables, prose
 * tables, and the summary tables that share the file.
 *
 * Status is keyword-classified, not matched exactly, because the Status cell
 * carries dates, ADR references and explanatory clauses alongside the word.
 * Parked is tested FIRST so "Parked (..., see ADR-0005)" cannot be misread as
 * anything else; then Done, then Ready, else Backlog. blockedBy is read from the
 * "Blocked by" cell (cell 6). Tier (cell 5) is informational and not carried:
 * it duplicates Priority and is not a canonical ticket field.
 *
 * `phase` (D7) is derived structurally, not from a cell: the backlog groups its
 * ticket tables under "Phase N" section headings (e.g. "### Phase 3 — Core
 * implementation"). Scanning top-to-bottom, the most recent such heading sets the
 * phase for every ticket row beneath it, until the next heading resets it. Rows
 * before any Phase heading get no phase. `phase` is a backlog-owned header field,
 * so it comes from here and never from the content override.
 */
export function authTable(text) {
  const tickets = [];
  let phase; // current phase from the most recent "Phase N" heading; unset before the first
  for (const line of text.split(/\r?\n/)) {
    const phaseHeading = line.match(/^#{1,4}\s+Phase\s+(\d+)\b/);
    if (phaseHeading) {
      phase = Number(phaseHeading[1]);
      continue;
    }
    // Fast reject: first cell must open with a backticked id.
    if (!/^\|\s*`[^`]+`\s*\|/.test(line)) continue;
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (cells.length !== 7) continue;

    const idMatch = cells[0].match(/^`([^`]+)`$/);
    if (!idMatch) continue; // first cell is more than a bare id -> not a ticket row
    const id = idMatch[1];

    const statusCell = cells[6];
    const backlogStatus = /\bParked\b/.test(statusCell)
      ? 'Parked'
      : /\bDone\b/.test(statusCell)
        ? 'Done'
        : /\bReady\b/.test(statusCell)
          ? 'Ready'
          : 'Backlog';

    const emptyish = (s) => s === '' || s === '-' || s === '—'; // '' | '-' | em dash
    tickets.push({
      id,
      title: cells[1],
      ...(emptyish(cells[2]) ? {} : { type: cells[2] }),
      ...(emptyish(cells[3]) ? {} : { priority: cells[3] }),
      ...(phase !== undefined ? { phase } : {}),
      blockedBy: emptyish(cells[5]) ? [] : backtickedIds(cells[5]),
      backlogStatus,
    });
  }
  return tickets;
}

/**
 * risk-block (SHIPPING, PRE-CLASSIFIED).
 *
 * Reads the portfolio's shared risk-scored backlog template. Unlike auth-table
 * this dialect is PRE-CLASSIFIED: a risk carries no dependency edges, so the
 * backlog author owns the whole status and derive-status never recomputes it.
 *
 * Item headings (`####`), all requiring an explicit `Score:` so prose headings
 * can never become cards:
 *   #### Risk #3: Title — Score: 21              -> RISK-3   (canonical template)
 *   #### Risk #2 (review #1): Title — Score: 12  -> RISK-2   (qualified variant)
 *   #### Risk PBR-07: Title — Score: 10          -> PBR-07   (explicit-id variant)
 *   #### Risk AUTH-084: Title — Score: n/a       -> AUTH-084 (deliberately unscored)
 * `Score: n/a` is for work nobody has assessed: the card has no score and takes its
 * priority from the band heading alone.
 * Inside a `Resolved Risks` section a scoreless closure heading is also an item:
 *   #### Title ✅ Resolved 2026-08-07            -> RES-<slug of title>
 *
 * A heading that matches neither form is never skipped if it looks like an item (PP-44).
 * The drift-gate reads the backlog this same way, so a skipped item would be missing from
 * board and check alike. These are errors, all reported together with their line numbers:
 *   - any `####` heading inside a priority band or a `Resolved Risks` section, which run to
 *     the next heading of level 1 to 3;
 *   - elsewhere, a `####` heading with a `Score:` or a `**Status:**` line;
 *   - a heading of level 3, 5 or 6 that ends in a `Score:` marker.
 * Prose `####` headings ("Out of scope", "Validation and closure criteria") belong outside
 * those sections, where they are ignored.
 *
 * Priority band comes from the enclosing `### HIGH|MEDIUM|LOW Priority` heading,
 * falling back to the score (>=20 HIGH, >=10 MEDIUM, else LOW) so a band is
 * always present to group and badge by. The renderer has no phase concept for
 * this dialect; band + score take that role.
 *
 * Body content is read from the backlog itself — `**Problem:**` (plus any
 * `**Impact Analysis:**`) becomes the description and `**Success Criteria:**`
 * checkboxes become acceptance — so a risk-scored project needs no per-project
 * content override. An override, where supplied, still wins (see mergeContent).
 *
 * Status vocabulary -> column (pre-classified pass-through):
 *   COMPLETE -> Done | IN PROGRESS -> In Progress
 *   READY TO START (or READY START) -> Ready | BLOCKED -> Backlog
 *   RECORDED -> Parked | RESOLVED -> Done, inside a resolved section only
 * A resolved-section entry is Done. An item with no Status line is Backlog.
 * A status is an error if its words lead to different columns, negate a known word, or
 * include none, or if the item has more than one Status line.
 *
 * RECORDED is the accepted-risk terminal state: the risk was asserted and
 * consciously not accommodated, so it is closed to work but is not a delivery.
 * It maps to Parked rather than Done because Parked sits outside the
 * Backlog -> Done flow (see derive-status.mjs COLUMNS) and a parked ticket never
 * becomes Ready again - exactly the semantics of an accepted risk. Filing such an
 * item as Backlog (the pre-1.2.0 fallback) advertises open work nobody intends
 * to do: parabank-bank-automation authors RECORDED for three risks, all of which
 * landed in Backlog before this mapping existed.
 */

const BAND_RE = /^#{2,3}\s+(HIGH|MEDIUM|LOW)\s+Priority\b/i;
const RESOLVED_SECTION_RE = /^#{2,3}\s+Resolved\s+Risks?\b/i;
/** `Risk <ref>: <title> — Score: <n>` or `Score: n/a`; ref is `#N`, `#N (qualifier)` or an id. */
const ITEM_RE = /^####\s+Risk\s+(#\s*\d+(?:\s*\([^)]*\))?|[A-Za-z][\w.-]*)\s*:\s*(.+?)\s*[—–-]\s*Score:\s*(\d+|n\/a)\s*$/;
/** Scoreless closure heading, only meaningful inside a Resolved Risks section. */
const RESOLVED_ITEM_RE = /^####\s+(.+?)\s*(?:✅\s*)?Resolved\b.*$/;

/** Status words in precedence order; words that share a column may appear together. */
const STATUS_WORDS = [
  { re: /\bCOMPLETE\b/, status: 'Done', backlogStatus: 'Done' },
  { re: /\bIN\s+PROGRESS\b/, status: 'In Progress', backlogStatus: 'Ready' },
  { re: /\bREADY(?:\s+TO)?\s+START\b/, status: 'Ready', backlogStatus: 'Ready' },
  { re: /\bBLOCKED\b/, status: 'Backlog', backlogStatus: 'Backlog' },
  { re: /\bRECORDED\b/, status: 'Parked', backlogStatus: 'Parked' },
  { re: /\bRESOLVED\b/, status: 'Done', backlogStatus: 'Done', resolvedOnly: true },
];
const NEGATED_RE = /\bINCOMPLETE\b|\bNOT\s+(?:YET\s+)?(?:COMPLETE|IN\s+PROGRESS|READY|BLOCKED|RECORDED|RESOLVED)\b/;
const STATUS_LINE_RE = /^\*\*Status:\*\*/;

/**
 * Read an item's authored status, or say why it cannot be read.
 * @returns {{status:string, backlogStatus:string} | {problem:string}}
 */
function readStatus(body, resolved) {
  const statusLines = body.filter((l) => STATUS_LINE_RE.test(l));
  if (statusLines.length === 0) {
    return resolved ? { status: 'Done', backlogStatus: 'Done' } : { status: 'Backlog', backlogStatus: 'Backlog' };
  }
  if (statusLines.length > 1) return { problem: `has ${statusLines.length} status lines` };

  const authored = statusLines[0].replace(STATUS_LINE_RE, '').trim();
  const word = authored.toUpperCase();
  if (NEGATED_RE.test(word)) return { problem: `status '${authored}' negates a status word` };
  const hits = STATUS_WORDS.filter((w) => w.re.test(word));
  if (hits.length === 0) return { problem: `status '${authored}' has no known status word` };
  if (new Set(hits.map((h) => h.status)).size > 1) {
    return { problem: `status '${authored}' holds statuses for different columns` };
  }
  if (!resolved && hits.every((h) => h.resolvedOnly)) {
    return { problem: `status '${authored}' belongs under 'Resolved Risks'` };
  }
  return { status: hits[0].status, backlogStatus: hits[0].backlogStatus };
}

/** Stable, readable id for a resolved entry that carries no explicit risk ref. */
function slugId(title) {
  const slug = title
    .replace(/[`*_]/g, '')
    .replace(/[^A-Za-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toUpperCase()
    .split('-')
    .filter(Boolean)
    .slice(0, 6)
    .join('-');
  return `RES-${slug || 'ITEM'}`;
}

/** Band for a score, used when no band heading encloses the item. */
function bandForScore(score) {
  if (score === undefined) return undefined;
  if (score >= 20) return 'HIGH';
  if (score >= 10) return 'MEDIUM';
  return 'LOW';
}

/** Collect the lines of a `**Label:**` block until the next label or heading. */
function labelBlock(lines, label) {
  const head = new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.*)$`);
  const out = [];
  let active = false;
  for (const line of lines) {
    const m = line.match(head);
    if (m) {
      active = true;
      if (m[1].trim()) out.push(m[1].trim());
      continue;
    }
    if (!active) continue;
    if (/^#{1,6}\s/.test(line) || /^\*\*[^*]+:\*\*/.test(line)) break;
    out.push(line);
  }
  return out.join('\n').trim();
}

export function riskBlock(text) {
  const tickets = [];
  const problems = [];
  const seen = new Set();
  const lines = text.split(/\r?\n/);
  /** Lines after a heading, up to the next heading of any level. */
  const bodyOf = (i) => {
    let stop = i + 1;
    while (stop < lines.length && !/^#{1,6}\s/.test(lines[stop])) stop += 1;
    return lines.slice(i + 1, stop);
  };

  // Index every item heading first, so a body is exactly the lines up to the next heading.
  const marks = [];
  let band;
  let inResolved = false;
  let inItemSection = false; // ends at the next heading of level 1 to 3; band and inResolved do not
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const bandMatch = line.match(BAND_RE);
    if (bandMatch) {
      band = bandMatch[1].toUpperCase();
      inResolved = false;
      inItemSection = true;
      continue;
    }
    if (RESOLVED_SECTION_RE.test(line)) {
      inResolved = true;
      band = undefined;
      inItemSection = true;
      continue;
    }
    if (/^#{1,3}\s/.test(line)) inItemSection = false;
    const item = line.match(ITEM_RE);
    if (item) {
      const ref = item[1].replace(/\s+/g, '');
      const id = ref.startsWith('#') ? `RISK-${ref.slice(1).replace(/\(.*\)$/, '')}` : ref.toUpperCase();
      marks.push({ i, id, title: item[2].trim(), score: item[3] === 'n/a' ? undefined : Number(item[3]), band, resolved: inResolved });
      continue;
    }
    if (inResolved && line.startsWith('#### ')) {
      const res = line.match(RESOLVED_ITEM_RE);
      if (res) {
        const title = res[1].replace(/[—–-]\s*$/, '').trim();
        marks.push({ i, id: slugId(title), title, score: undefined, band: undefined, resolved: true });
        continue;
      }
    }
    const looksLikeItem = /^####\s/.test(line)
      ? inItemSection || /\bScore:/i.test(line) || bodyOf(i).some((l) => STATUS_LINE_RE.test(l))
      : /^#{3,6}\s.*\bScore:\s*(?:\d+|n\/a)\s*$/i.test(line);
    if (looksLikeItem) {
      problems.push(
        `line ${i + 1}: '${line.trim()}' makes no card — write it as '#### Risk <ref>: <title> — Score: <n>' ` +
          '(or n/a), or move prose out of the priority and resolved sections',
      );
    }
  }

  for (const m of marks) {
    const body = bodyOf(m.i);
    const { status, backlogStatus, problem: statusProblem } = readStatus(body, m.resolved);
    if (statusProblem) problems.push(`line ${m.i + 1}: '${lines[m.i].trim()}' ${statusProblem}`);

    // Score may also be authored as "**Priority Score:** ... = **21 points**".
    let score = m.score;
    if (score === undefined) {
      const ps = body.find((l) => /^\*\*Priority Score:\*\*/.test(l));
      const num = ps && ps.match(/=\s*\*\*(\d+)/);
      if (num) score = Number(num[1]);
    }

    const problem = labelBlock(body, 'Problem');
    const impact = labelBlock(body, 'Impact Analysis');
    const descriptionParts = [];
    if (problem) descriptionParts.push(problem);
    if (impact) descriptionParts.push(`Impact analysis:\n${impact}`);
    const description = descriptionParts.join('\n\n');

    const criteria = labelBlock(body, 'Success Criteria');
    const acceptance = criteria
      .split(/\r?\n/)
      .map((l) => l.match(/^\s*[-*]\s*\[[ xX]\]\s*(.+?)\s*$/))
      .filter(Boolean)
      .map((x) => x[1]);

    if (seen.has(m.id)) {
      problems.push(
        `line ${m.i + 1}: duplicate ticket id '${m.id}' — ids must be unique; ` +
          'give the risks distinct numbers or explicit ids',
      );
    }
    seen.add(m.id);

    const priority = m.band ?? bandForScore(score);
    tickets.push({
      id: m.id,
      title: m.title,
      ...(score !== undefined ? { score } : {}),
      ...(priority !== undefined ? { priority } : {}),
      blockedBy: [],
      backlogStatus,
      status,
      ...(description ? { description } : {}),
      ...(acceptance.length ? { acceptance } : {}),
    });
  }
  if (problems.length) {
    throw new Error(`backlog dialect 'risk-block' found ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
  }
  return tickets;
}

/**
 * status-table (SHIPPING, PRE-CLASSIFIED).
 *
 * Reads a backlog that lists items in tables whose layouts differ but whose columns are
 * named, and states its own totals (gb.automation.smoketests.sudoku.poc). An item table is
 * any table whose header has `ID` and `Title`; every cell is found by column name, never
 * by position. Status comes from `Status`, or, in an archive table, from the presence of
 * a `Resolved` date column. An item that has no row is read from its detail record:
 *   ### <ID>: <title>   followed by   **Status:** <word> ...
 *
 *   Open -> Backlog | In Progress -> In Progress | Resolved -> Done
 *
 * Open is not Ready: this backlog says only that an item is unfinished, not that anyone
 * may start it. The same item may be listed more than once (a work table and the
 * archive); the first row wins, later ones fill its gaps, and every mention must agree.
 *
 * The backlog's own `Status | Count` Summary table is required and is checked against
 * what was read, so an item this adapter cannot see is an error rather than a missing
 * card. All problems are reported together.
 */
const STATUS_COLUMN = { Open: 'Backlog', 'In Progress': 'In Progress', Resolved: 'Done' };
const ITEM_ID = '[A-Z]+-\\d+(?:-[A-Z0-9]+)*';
const DETAIL_RE = new RegExp(`^###\\s+(${ITEM_ID})\\s*[:·]\\s*(.+?)\\s*$`);

/** Split a Markdown table row into trimmed cells; `\|` is a literal pipe. */
function tableCells(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim().replace(/\\\|/g, '|'));
}

export function statusTable(text) {
  const lines = text.split(/\r?\n/);
  const isRule = (l) => /^\|[\s:|-]*-[\s:|-]*\|\s*$/.test(l ?? '');
  const problems = [];
  const items = new Map();
  const summary = new Map();
  let sawSummary = false;

  /** Record one mention of an item, checking it against any earlier mention. */
  const add = (where, id, authored, fields) => {
    const known = items.get(id);
    if (!known) {
      items.set(id, { id, authored, where, fields });
      return;
    }
    if (known.authored !== authored) {
      problems.push(`${id}: ${known.where} says '${known.authored}' but ${where} says '${authored}'`);
    }
    for (const [k, v] of Object.entries(fields)) known.fields[k] ??= v;
  };

  const fieldsOf = (title, priority, stack) => ({
    title,
    ...(priority ? { priority: priority.toUpperCase() } : {}),
    ...(stack ? { type: stack } : {}),
  });

  for (let i = 0; i < lines.length; i += 1) {
    if (!lines[i].startsWith('|') || !isRule(lines[i + 1])) continue;
    const head = tableCells(lines[i]);
    const isSummary = head.length === 2 && head[0] === 'Status' && head[1] === 'Count';
    const isItems = head.includes('ID') && head.includes('Title');
    const byStatus = head.includes('Status');
    if (isItems && !byStatus && !head.includes('Resolved')) {
      problems.push(`line ${i + 1}: item table has neither a Status nor a Resolved column`);
    }
    if (isSummary && sawSummary) problems.push(`line ${i + 1}: a second Summary table`);
    if (isSummary) sawSummary = true;

    let r = i + 2;
    for (; r < lines.length && lines[r].startsWith('|'); r += 1) {
      const cells = tableCells(lines[r]);
      if (isSummary) {
        summary.set(cells[0].replace(/\*/g, ''), (cells[1] ?? '').replace(/\*/g, ''));
        continue;
      }
      if (!isItems) continue;
      const id = cells[head.indexOf('ID')] ?? '';
      const where = `line ${r + 1}`;
      if (!new RegExp(`^${ITEM_ID}$`).test(id)) {
        problems.push(`${where}: '${id}' is not an item id`);
        continue;
      }
      if (cells.length !== head.length) {
        problems.push(`${id}: ${where} has ${cells.length} cells, its header has ${head.length}`);
        continue;
      }
      const cell = (name) => (head.includes(name) ? cells[head.indexOf(name)] : '');
      const authored = byStatus ? cell('Status') : 'Resolved';
      if (!Object.hasOwn(STATUS_COLUMN, authored)) problems.push(`${id}: ${where} has unknown status '${authored}'`);
      if (!cell('Title')) problems.push(`${id}: ${where} has no title`);
      add(where, id, authored, fieldsOf(cell('Title'), cell('Priority'), cell('Stack(s)')));
    }
    i = r - 1;
  }

  // Detail records: the only source for some items, and a cross-check for the rest.
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(DETAIL_RE);
    if (!m) continue;
    const label = {};
    for (let j = i + 1; j < lines.length && !/^#{1,3}\s/.test(lines[j]); j += 1) {
      const l = lines[j].match(/^\*\*(Status|Priority|Stack\(s\)):\*\*\s*(.+?)\s*$/);
      if (l) label[l[1]] ??= l[2];
    }
    const where = `the detail record at line ${i + 1}`;
    const word = label.Status?.match(/^(Open|In Progress|Resolved)\b/)?.[1];
    if (word) {
      add(where, m[1], word, fieldsOf(m[2], label.Priority?.match(/^\w+/)?.[0], label['Stack(s)']));
    } else if (label.Status) {
      problems.push(`${m[1]}: ${where} has unknown status '${label.Status}'`);
    } else if (!items.has(m[1])) {
      problems.push(`${m[1]}: ${where} has no status, and the item has no table row`);
    }
  }

  const found = [...items.values()];
  if (!sawSummary) {
    problems.push("no Summary table ('Status | Count') to check the items against");
  } else {
    const expected = { Total: found.length };
    for (const s of Object.keys(STATUS_COLUMN)) expected[s] = found.filter((t) => t.authored === s).length;
    for (const [name, count] of Object.entries(expected)) {
      const stated = summary.get(name);
      if (stated !== String(count)) {
        problems.push(`Summary table says ${name} is ${stated ?? 'missing'}, but ${count} item(s) were read`);
      }
    }
  }

  if (problems.length) {
    throw new Error(`backlog dialect 'status-table' found ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
  }
  return found.map(({ id, authored, fields }) => ({
    id,
    ...fields,
    blockedBy: [],
    backlogStatus: authored === 'Resolved' ? 'Done' : authored === 'In Progress' ? 'Ready' : 'Backlog',
    status: STATUS_COLUMN[authored],
  }));
}

/**
 * Adapter registry. `graphDerived` decides whether derive-status.mjs recomputes
 * Ready/Backlog from the dependency graph (true) or the adapter's authored
 * `status` is passed through unchanged (false).
 */
export const ADAPTERS = {
  'auth-table': { parse: authTable, graphDerived: true },
  'risk-block': { parse: riskBlock, graphDerived: false },
  'status-table': { parse: statusTable, graphDerived: false },
};

/**
 * Run the named adapter and enforce the fail-loudly contract.
 * @returns {{tickets:Array, graphDerived:boolean}}
 * @throws if the dialect is unknown or the adapter parses zero tickets.
 */
export function parseBacklog(text, dialect) {
  const adapter = ADAPTERS[dialect];
  if (!adapter) {
    throw new Error(
      `unknown backlog dialect '${dialect}' — expected one of: ${Object.keys(ADAPTERS).join(', ')}`,
    );
  }
  const tickets = adapter.parse(text);
  if (tickets.length === 0) {
    throw new Error(
      `backlog dialect '${dialect}' parsed zero tickets — the backlog is unparseable or empty; ` +
        'a silently-empty board is never an acceptable success.',
    );
  }
  return { tickets, graphDerived: adapter.graphDerived };
}
