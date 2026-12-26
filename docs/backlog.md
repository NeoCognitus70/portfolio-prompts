# portfolio-prompts — Backlog

**Version:** 42 — **PP-44 resolved (2026-12-26):** generator 1.4.0 fails, by name, on a `risk-block` item it cannot read. It is on npm and checks the board in all seven `risk-block` projects. Nothing is open.

**Previous version:** 41 — **PP-45 resolved (2026-12-26):** generator 1.3.0 is on npm, and the `auth-separation` and Sudoku CI gates are proven on it. The registry records both formats and the Sudoku board address. Only PP-44 is open.

**Previous version:** 40 — **PP-45 opened (2026-12-26):** a `status-table` format for the Sudoku backlog, and unscored `risk-block` items for `auth-separation`, as generator 1.3.0 under the approved P-13 stage 5 plan. In progress until 1.3.0 is on npm.

**Previous version:** 39 — **PP-44 opened (2026-12-23):** the Kanban `risk-block` adapter leaves out backlog items without warning when their heading does not match its pattern. Raised by portfolio decision brief 2, G3 option 1. Not started.

**Previous version:** 38 — **PP-43 record corrected (2026-12-22):** the ParaBank and bfx gates were already on 1.2.1 when v37 said they were still on 1.2.0. Both re-pins merged on 2026-12-21 (ParaBank [#97](https://github.com/GBrooks1970/parabank-bank-automation/pull/97), bfx [#61](https://github.com/GBrooks1970/bfx-ws-screenplay/pull/61)). No status changes.

**Previous version:** 37 — **PP-43 resolved (2026-12-21):** `portfolio-kanban-generator@1.2.1` is live on npm through staged publishing, and Saleor's CI gate prints its result and fails on a drifted board. ParaBank and bfx re-pins follow under P-13.

**Previous version:** 36 — **PP-43 opened (2026-12-20):** the Kanban CLI exits 0 having done nothing when started through a symlink, so every Linux CI drift-gate was inert; fix and 1.2.1 release under the owner-approved P-13 plan v2. In progress.

**Previous version:** 35 — [Sudoku plan path](implementation-plans/2026-12-13_sudoku-plan-path.md#outcome)
verified on 13 December 2026. [PR #152](https://github.com/NeoCognitus70/portfolio-prompts/pull/152)
merged at `1aaebc9`. The registry resolves `DOCS/.implementation-plans/_index.md`.
The full workspace check passed. [PR #150](https://github.com/NeoCognitus70/portfolio-prompts/pull/150)
also closed the Loan delivery review after the classification fix.

**Previous version:** 34 — [Loan path correction](implementation-plans/2026-12-08_loan-docs-lowercase.md#outcome)
verified on 9 December 2026 after PR #149. Use the lowercase decision register.
[PR #151](https://github.com/NeoCognitus70/portfolio-prompts/pull/151)
resolved the Swag Labs classification finding. On 13 December 2026 the
workspace check passed on main and the Loan delivery review without an
exception.

**Previous version:** 33 — PP-42 resolved; installed acceptance completed 2026-11-02 and close-out recorded 2026-11-03. PP-41 merged in PR #129 as `ef43b0e`; its support records merged in PR #342 as `8387bcb`.

**Previous version:** 30 — **`portfolio-kanban-generator@1.2.0` is published** (2026-09-10, MIT, dist-tag
`latest`) carrying PP-40, and verified from a neutral directory: the published artefact regenerates
`parabank-bank-automation` as **6 Done / 3 Parked / 0 Backlog**. Publish run
[`34520241847`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/34520241847). The
owner npm gate v29 recorded is discharged; P-13 Phase 3 can now pin `1.2.0`.
v29 — PP-40 resolved 2026-09-10: the `risk-block` adapter maps the **RECORDED**
status to **Parked**, so an accepted risk — asserted and consciously not accommodated — is no
longer filed as open work. Found by probing the P-13 Phase 2 projects with the shipped adapter
before reshaping them: `parabank-bank-automation` authors RECORDED for three risks and every one
of them landed in Backlog, so its board would have advertised open work nobody intends to do. The
same probe showed **bfx-ws-screenplay and parabank both already parse cleanly** (17/17 and 9/9
items, zero phantoms), so P-13 Phase 2 needs no heading reshape in either. `kanban-v1.2.0` is
prepared and is an owner npm gate.
v28 — PP-39 resolved 2026-09-08 and the combined release shipped: `write-walkthrough`
is now a skill and `check-library.py` gates prompt->skill coverage in both directions, so a
documented lifecycle stage can no longer be invisible to a skill-driven agent.
`portfolio-kanban-generator@1.1.0` is published (MIT, dist-tag `latest`) carrying PP-37 and PP-38,
verified end to end from a clean directory. There are no outstanding items; P-13 Phases 2-3 are
unblocked.
v27 — PP-37 and PP-38 resolved 2026-09-08: the shared Kanban renderer is bounded to the
viewport so every column is reachable, and the `risk-block` dialect ships as a template adapter that
reads card body from the backlog. P-13 Phases 0–1 are complete; the combined `kanban-v1.1.0` release
is an owner npm gate. PP-39 is the only outstanding item.
v26 — PP-39 opened 2026-09-08: `write-walkthrough.prompt.md` is the only prompt in
the library with no `skills/` wrapper, so the lifecycle's walkthrough stage is undiscoverable to a
skill-driven agent and was silently skipped in the PP-37/PP-38 cycle.
v25 — PP-37 and PP-38 opened 2026-09-08 from portfolio backlog item **P-13**
(per-project Kanban rollout) following decision **D9 — Option A, scoped**: PP-37 fixes the shared
Kanban renderer's horizontal-scroll defect (P-13 Phase 0, which gates the fan-out) and PP-38
promotes the `risk-block` scaffold to a shipping template adapter (P-13 Phase 1).
v24 — PP-36 resolved 2026-09-07: the shared per-project Kanban generator + drift-gate
(`tools/kanban/`, decisions D5–D8) is built, tested, wired into the self-gate, published as the public
npm package `portfolio-kanban-generator@1.0.0`, and adopted by its first consumer (`auth-separation`).
PP-00..PP-36 are resolved. v23 — PP-35 resolved 2026-09-04 after patch
release `0.4.1` merged through PR #76, passed its exact-merge gate, was reinstalled from merged `main`,
and produced no attributable warning in a fresh Codex process. The installed cache matches all 66
release-bearing source files. The remaining icon warnings belong to the external bundled `spreadsheets`
plugin.
**Last Updated:** 2026-12-23
**Based on:** Second full library review ([`docs/library-review_2026-07-13.md`](library-review_2026-07-13.md)),
whose theme is turning the prose registry into machine-readable config and packaging the prompts as
portable skills, and its update review
([`docs/library-review_2026-07-15.md`](library-review_2026-07-15.md)), which confirmed all eight
2026-07-13 weaknesses resolved or acceptably residual. The first review (2026-06-17) produced
PP-00..PP-12 (all resolved). Items carry the `PP-` prefix and mirror
`WORKLIST_portfolio-prompts.md` at the portfolio root (loop memory, outside this repo).

This backlog is the source of truth for improvements to the **prompt library itself**. Ordering is
by priority score (highest first).

**Priority Scoring System** (adapted for a docs/prompt library):
- **Score = Security Impact (0–10) + Drift/Breakage Probability (0–10) + Maintenance Burden (0–10)**
- For a prompt library, **Security Impact is effectively 0**; priority is driven by drift risk
  (the same rule restated in many files going out of sync) and maintenance burden.
- **HIGH (20–30) / MEDIUM (10–19) / LOW (0–9).**

**Scope note (PP-00 decision):** `portfolio-prompts` is a **meta** member of the registry — it is
self-onboarded (this backlog exists, so single-project prompts such as `resume-session`,
`derive-worklist`, `loop-worklist`, `write-implementation-log`, and `write-code-review` work
against `PROJECT=portfolio-prompts`), but it is **not a target of the orchestration fan-outs**
(`derive-all-worklists`, `loop-all-worklists`, `review-all-projects`), which operate on the
test-automation projects, not the prompt library.

---

## Outstanding Items

PP-00..PP-45 are resolved. Nothing is open.

---

## Risk Summary

| Priority | Count | Status Distribution |
|---|---|---|
| HIGH (20–30) | 0 | — |
| MEDIUM (10–19) | 24 | **24 complete** (PP-00, PP-03, PP-04, PP-05, PP-10, PP-13, PP-14, PP-15, PP-16, PP-25, PP-26, PP-31, PP-32, PP-33, PP-34, PP-36, PP-37, PP-38, PP-40, PP-42, PP-43, PP-44, PP-45) — 0 open |
| LOW (0–9) | 22 | **22 complete** (PP-01, PP-02, PP-06..PP-09, PP-11, PP-12, PP-17..PP-24, PP-27, PP-28, PP-29, PP-30, PP-35, PP-41) — 0 open |
| **Total Outstanding** | **0** | — |
| Resolved | 46 | PP-00..PP-45 |

**Outstanding, by suggested order:** none.

---

## Resolved Items

Resolved items are kept as a record that the gap existed, verbatim as last written, grouped by the
review cycle that produced them (newest first) and in item order within each group.

### From the 2026-12-23 portfolio decision brief 2 (PP-44)

#### PP-44: The Kanban generator leaves out backlog items without warning — Score: 14 ✅ Resolved 2026-12-26

**Priority Score:** Security Impact (0) + Breakage Probability (8) + Maintenance Burden (6) = **14 points**
**Status:** RESOLVED 2026-12-26: `portfolio-kanban-generator@1.4.0` is live and pinned in all seven `risk-block` projects.
**Authority:** Raised under portfolio decision brief 2, G3 option 1, accepted by the owner on 2026-12-23. [Plan v1](implementation-plans/2026-12-26_pp-44-report-unread-backlog-items.md), K1 (a) and K2 (a), approved by Gary Brooks on 2026-12-26 ("Approve v1").

**Problem:**
The `risk-block` adapter skipped any `####` heading it did not recognise. The drift-gate reads the backlog the same way, so a skipped item was missing from board and check alike and the gate passed. On 2026-12-23 that hid items in TradeBlotter, Loan and Energy, and showed TradeBlotter's half-blocked Risk #8 as Done.

**Success Criteria:**
- [x] A `####` heading that carries a `Score:` but makes no card is reported by name, and `--check` fails.
- [x] A status line whose words lead to different columns is reported, and `--check` fails. The plan narrowed this from "two different statuses", because 13 good items say both `COMPLETE` and `RESOLVED`.
- [x] Prose `####` headings outside the priority and resolved sections still make no card and no report.
- [x] Unscored items: every `####` heading inside a priority or resolved section must make a card.
- [x] The 19 fault tests failed on 1.3.0 code, the release then current, before the change. All seven boards passed on the packed 1.4.0, unchanged, with no new failure.

**Known exclusions:** ParaBank's 12 finished `###` work items have no `Score:`, so they are neither carded nor reported. Credit Dashboard's six finished maintenance items sit outside its board by its own backlog's wording, and it uses `auth-table`.

**Evidence:**
- Code: [PR #177](https://github.com/NeoCognitus70/portfolio-prompts/pull/177) (`3490404`). Tag `kanban-v1.4.0`; run 52005136643 staged the release and the owner approved it. The published files match the tag.
- Pins: Auth [#34](https://github.com/GBrooks1970/auth-separation/pull/34) (`f38a278`), Saleor [#39](https://github.com/GBrooks1970/saleor-graphql-automation/pull/39) (`8832ffe`), ParaBank [#103](https://github.com/GBrooks1970/parabank-bank-automation/pull/103) (`11bb535`), Bitfinex [#64](https://github.com/GBrooks1970/bfx-ws-screenplay/pull/64) (`01255fa`), Loan [#39](https://github.com/GBrooks1970/loan-origination-parity/pull/39) (`e504056`), Energy [#10](https://github.com/GBrooks1970/energy-supplier-portal-automation/pull/10) (`68b5687`) and TradeBlotter [#28](https://github.com/GBrooks1970/tradeblotter-wpf-screenplay/pull/28) (`1ca77a4`).
- The gate failed by name on a heading broken on purpose: in all seven projects locally, and in TradeBlotter CI run 52006435379. 1.2.1 had accepted that same backlog and board.
- After the merges, every `main` run passed and printed `kanban: in sync`: Auth 52007736144, Saleor 52007735087, ParaBank 52007735627, Bitfinex 52007736784, Loan 52007735519, Energy 52007735679 and TradeBlotter 52007736054.

### From the 2026-12-26 P-13 stage 5 boards (PP-45)

#### PP-45: Read the Sudoku and auth-separation backlogs in the Kanban generator — Score: 12 ✅ Resolved 2026-12-26

**Priority Score:** Security Impact (0) + Breakage Probability (5) + Maintenance Burden (7) = **12 points**
**Status:** RESOLVED 2026-12-26: `portfolio-kanban-generator@1.3.0` is live and both consuming repositories' CI gates are proven.
**Authority:** Portfolio [P-13 stage 5 plan v1](https://github.com/GBrooks1970/test-automation-portfolio/blob/main/docs/implementation-plans/2026-12-26_p-13-stage-5-boards.md), J1 (a) and J2 (a), approved by Gary Brooks on 2026-12-26 ("Approve v1").

**Problem:**
Two projects are due a board in the shared generator, and 1.2.1 can read neither backlog. Sudoku lists its items in tables with nine column layouts. `auth-separation` is moving to `risk-block`, but its 51 tickets have no scores and its backlog refuses invented ones.

**Success Criteria:**
- [x] A `status-table` format reads item tables by column name, and detail records for items with no row. The Sudoku backlog at `3e728b8` gives 135 cards (1 Backlog, 134 Done), its own Summary total.
- [x] It fails, naming the item, on an unknown status, a malformed row, mentions that disagree, or a count that differs from the Summary table.
- [x] `Score: n/a` makes an unscored `risk-block` card. A heading with no `Score:` still makes no card.
- [x] The 20 new tests failed on 1.2.1 first.
- [x] The seven existing boards all print `in sync` under the new code.
- [x] `portfolio-kanban-generator@1.3.0` is on npm, and both projects' CI gates are proven on it.

**Evidence:**
- Code: [PR #175](https://github.com/NeoCognitus70/portfolio-prompts/pull/175) (`2c3d819`). Tag `kanban-v1.3.0`; run 51970628453 staged the release and the owner approved it.
- `auth-separation` [#33](https://github.com/GBrooks1970/auth-separation/pull/33) (`3e69401`): the gate failed on an edited card in run 51971580474 and passed once restored in run 51971811901. `main` run 51973422709 printed `kanban: in sync — 61 ticket(s), 15 Done / 46 Parked.`
- Sudoku [#158](https://github.com/GBrooks1970/gb.automation.smoketests.sudoku.poc/pull/158) (`3caea06`): the gate failed on an edited card in run 51971818078 and passed once restored in run 51971931397. `main` run 51977235754 printed `kanban: in sync — 137 ticket(s), 1 Backlog / 136 Done.`

### From the 2026-12-20 P-13 drift-gate correction (PP-43)

#### PP-43: The Kanban CLI runs silently when started through a symlink — Score: 16 ✅ Resolved 2026-12-21

**Priority Score:** Security Impact (2) + Breakage Probability (9) + Maintenance Burden (5) = **16 points**
**Status:** RESOLVED 2026-12-21: `portfolio-kanban-generator@1.2.1` is live and a consuming repository's Linux CI gate is proven.
**Authority:** P-13 plan v2, then plan v3 for the staged release ("Approve amendment", D8 (a)), approved by Gary Brooks on 2026-12-20 ("Approve v2 as recommended"), stage 2F. The owner authorised the agent to push the single tag `kanban-v1.2.1` once the fix PR has merged on green.

**Problem:**
`generate-kanban.mjs` ran only when `import.meta.url === \`file://${process.argv[1]}\`` or `argv[1]` ended with `generate-kanban.mjs`. On Linux, `npx` and npm scripts start the bin through a `node_modules/.bin/generate-kanban` symlink, so neither matched and the process exited 0 having done nothing. Every CI drift-gate wired to the package passed vacuously (ParaBank `main` run 50671897882, Saleor PR run 50676258776, auth-separation, credit-dashboard, and bfx since 2026-09-15). On Windows the `.cmd` shim passes the real `.mjs` path, so local runs worked and hid it. The 2026-09-22 P-13 reconciliation found the symptom and asked for a `bin` alias, a packaged smoke test and a patch release; none was made.

**Success Criteria:**
- [x] Tests start the CLI as a child process, by its `.mjs` path and through a bin-style symlink, and fail on a missing `kanban:` line or a drifted board that does not exit 1. The PR's first run, with only the tests, failed on Linux.
- [x] `publish-kanban.yml` runs on generator pull requests and installs the packed tarball, running it through `npx` under both bin names; zero output fails the job.
- [x] The entry guard compares real paths; `portfolio-kanban-generator` is a `bin` alias; the version is `1.2.1`. The PR run after the fix passes.
- [x] `portfolio-kanban-generator@1.2.1` is published and a consuming repository's CI log shows its `kanban:` line. npm refused a direct publish (`E_STAGE_REQUIRED`), so under P-13 plan v3 the workflow stages the release and the owner approves it with 2FA.

**Evidence:**
- Fix: [PR #158](https://github.com/NeoCognitus70/portfolio-prompts/pull/158), red then green. Tests-only commit `8932d2b` failed on Linux (publish run 50678850085, `not ok 22 - the CLI runs when started through a bin-style symlink`); after the fix both checks passed and the packaged step printed `kanban: in sync` and exited 1 on a drifted board under both bin names. Merged as `f59aab6`.
- Release: direct publish was refused three times in run 50680280172 (E404 stale token, E403 no 2FA bypass, then `E_STAGE_REQUIRED`). [PR #159](https://github.com/NeoCognitus70/portfolio-prompts/pull/159) (`61b9fb1`) moved the tag run to `npm stage publish` (npm 11.21.3). Tag `kanban-v1.2.1` was moved to `61b9fb1`; run 50686223464 staged 1.2.1 (stage `ba891307-8999-4ac9-938a-0446cf2d8edb`, shasum `32c94dd5e5bda382e2715f19e2b436ea8bfbeece`). The owner approved it with 2FA; the registry shows 1.2.1 as `latest` from 2026-12-21T16:35:25Z with both bin names and the same shasum.
- Consumer: Saleor [#35](https://github.com/GBrooks1970/saleor-graphql-automation/pull/35) pins 1.2.1. PR run 50848590715 printed `kanban: FAILED` on a one-byte board change; PR run 50848690396 and `main` run 50849611561 printed `kanban: in sync — 19 ticket(s), 1 In Progress / 18 Done.`
- Not part of this item: the ParaBank and bfx re-pins, delivered under P-13 stage 3R.
  **Correction (2026-12-22):** v37 said both gates still pinned 1.2.0. Both had moved to 1.2.1 on 2026-12-21:
  - ParaBank [#97](https://github.com/GBrooks1970/parabank-bank-automation/pull/97) (`082098a`): the gate failed on a drifted board in run [50850070977](https://github.com/GBrooks1970/parabank-bank-automation/actions/runs/50850070977) and passed once restored in run [50850235582](https://github.com/GBrooks1970/parabank-bank-automation/actions/runs/50850235582).
  - bfx [#61](https://github.com/GBrooks1970/bfx-ws-screenplay/pull/61) (`25a22a6`): the same proof in runs [50850398363](https://github.com/GBrooks1970/bfx-ws-screenplay/actions/runs/50850398363) and [50850679018](https://github.com/GBrooks1970/bfx-ws-screenplay/actions/runs/50850679018).
  - `auth-separation` and `credit-dashboard-sut` were not re-pinned. They go to the P-13 go/no-go.

### From the 2026-11-02 current-CI reporting correction (PP-42)

#### PP-42: Separate current CI from retired workflow history — Score: 10

**Score:** Security (0) + Drift (7) + Maintenance (3) = **10 (MEDIUM)**
**Status:** RESOLVED — technical acceptance completed 2026-11-02; close-out recorded 2026-11-03.

**Update (2026-11-03):** Source PR #131 merged as `d8b906671ca5111ead9b490cb559912c0ccf0b15`; support PR #345 merged as `824a9296e70247dcb1da86cb675667c3e4161774`. Exact-merge integrity run [41510446495](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/41510446495) passed. Supported installation of `0.7.5+codex.20261102190301` matched all 103 checked release-bearing files, scenario documentation and 18 registry rows. The fresh installed report at 22:18 UTC on 2 November classified Loan Origination current GREEN and retained its failed absent Pages workflow separately. Both main checkouts were synchronised and the two original task branches deleted locally and remotely. This documentation close-out uses separate owner-reviewed PRs.

**Original finding:** History-only aggregation reported Loan Origination RED because of an absent Pages workflow despite successful current CI. The correction uses complete workflow inventory and per-workflow default-branch runs; inactive workflows, missing coverage and historical failures remain visible.

**Acceptance:** 18 manual scenario rows reviewed; two executed negative assertions rejected incorrect aggregation. Fresh whole-registry acceptance covered 18 projects: 13 GREEN / 2 RED / 3 NO RUNS. These are dated observations, not a new status scan or a claim of exact-head coverage everywhere.

**Evidence:** [archived acceptance report](acceptance/2026-11-02_pp-42-post-merge.md), [scenarios](portfolio-status-ci-scenarios.md), [close-out log](implementation-logs/2026-11-03_pp-42-acceptance-closeout.md), [approved plan](implementation-plans/2026-11-02_pp-42-current-workflow-ci-aggregation.md).

### From the 2026-11-01 installed-status reconciliation (PP-41)

#### PP-41: Refresh the installed registry and handover index — Score: 8

**Status:** RESOLVED — source PR #129 merged on 2026-11-02 as `ef43b0edf59a29e1553f19490513c4baf900ef59`; support records PR #342 merged as `8387bcbb7412a6fcf8f12088d3067b14404683c5`. The supported 0.7.4 installation matches all 103 checked release-bearing files and all 17 source registry rows. Credit Dashboard is resting and its existing v22 is selected. The complete library gate passed.

**Evidence:** [implementation log](implementation-logs/2026-11-01_pp-41-installed-registry-refresh.md).

**Original finding:** source registry at `78cda57` already recorded Credit Dashboard resting/closed,
but the installed 0.7.3 cache said active. The generated handover manifest selected v21 instead of
the existing terminal v22. The completed correction assigns an unambiguous 0.7.4 installation
identity, uses the supported installer, verifies source/cache parity and regenerates the ignored
manifest while preserving terminal v22.

**Plan:** [PP-41](implementation-plans/2026-11-01_pp-41-installed-registry-refresh.md).
**Acceptance:** installed registry matches all 17 source rows; Credit Dashboard is resting;
manifest selects v22; library/registry/manifest checks pass; separate log and v10 handover exist.

### From the 2026-09-10 P-13 Phase 2 adapter-probe cycle (PP-40)

#### PP-40: Map the `RECORDED` status to Parked so an accepted risk is not shown as open work — Score: 10 ✅ Resolved 2026-09-10

**Score:** Security (0) + Drift (7) + Maintenance (3) = **10 (MEDIUM)**
**Status:** RESOLVED 2026-09-10 — `RECORDED` is a first-class terminal state in the `risk-block`
dialect and maps to Parked.
**Provenance:** P-13 Phase 2. Before reshaping the two conforming projects, both backlogs were run
through the shipped 1.1.0 adapter to measure the real gap rather than assume it. The reshape turned
out to be unnecessary — but the probe surfaced this defect instead.
**Problem:** the `risk-block` status vocabulary was COMPLETE / IN PROGRESS / READY TO START /
BLOCKED, with an unrecognised status falling through to the Backlog default.
`parabank-bank-automation` authors **`**Status:** RECORDED — asserted, not accommodated`** for
risks it has consciously accepted and closed rather than fixed (PBR-01, PBR-04, PBR-05). None of
those words matched, so all three were classified Backlog.
**Impact:** the generated board advertised a closed-out project as carrying open work. Parabank's
probe produced **7 Backlog cards on a project with 0 genuinely open risks** — three RECORDED, four
resolved-but-misfiled. Publishing that board as public evidence would have been actively worse than
publishing none. The failure was silent: the adapter's fail-loudly contract covers *zero* parsed
tickets, not tickets parsed into the wrong column.
**Why Parked and not Done:** Parked sits outside the Backlog -> Done flow (`derive-status.mjs`
`COLUMNS`) and a parked ticket never becomes Ready again — precisely the semantics of an accepted
risk. Done would misreport it as a delivery.

**Success Criteria:**

- [x] The `risk-block` adapter maps `RECORDED` to Parked for both `status` and `backlogStatus`.
- [x] A regression test proves the real gap: it fails with the mapping removed (`'Backlog'` vs
      `'Parked'`) and passes with it in place.
- [x] A guard test proves `RESOLVED` does not collide with `RECORDED` — an outstanding-section item
      marked RESOLVED is a bookkeeping error in *that* backlog and must not be silently
      reclassified.
- [x] The pre-classified status test covers the full vocabulary including the new state.
- [x] `tools/kanban/README.md` and the adapter docblock record the state and the reasoning.
- [x] The plugin manifests are version-bumped per the PP-33 convention (library content changed).
- [x] `cd tools/kanban && node --test` and `python tools/check-library.py` both pass.

**Depends on:** PP-38 (the template adapter this extends).

Completion evidence: `node --test` **60 pass** (was 58); the gap test was proven by removing the
mapping and observing `AssertionError: + 'Backlog' - 'Parked'`, then restoring it.
`check-library.py` PASS. `tools/kanban/package.json` is bumped to **1.2.0** and manifests to
`0.7.0`. **Update (2026-09-10):** the owner authorised the release and `kanban-v1.2.0` was cut from
`57dfe9b` — publish run
[`34520241847`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/34520241847)
succeeded and `portfolio-kanban-generator@1.2.0` is live on npm (dist-tag `latest`, MIT), verified
by running the **published** package from a directory outside the repository.

### From the 2026-09-08 Kanban rollout and lifecycle-coverage cycle (PP-37, PP-38, PP-39)

Opened by portfolio backlog item **P-13** after decision **D9 — Option A, scoped** was accepted.

#### PP-37: Fix the shared Kanban renderer's horizontal-scroll defect — Score: 13 ✅ Resolved 2026-09-08

**Score:** Security (0) + Drift (9) + Maintenance (4) = **13 (MEDIUM)**
**Status:** RESOLVED 2026-09-08 — the board is bounded to the viewport; P-13 Phase 0 is cleared,
so the fan-out is no longer gated on it.
**Provenance:** portfolio backlog item **P-13** (per-project Kanban rollout), Phase 0, and the root
decision note `portfolio-docs/programmes/p13-kanban/PORTFOLIO_KANBAN_D9_ADAPTER_STRATEGY_2026-09-08.md` §11 — both at the
portfolio root, outside this repository.
**Problem:** a generated board clips its right-hand columns and offers no usable horizontal
scrollbar, so `In Review`, `Done` and `Parked` cannot be reached. The cause is a height/overflow
interaction, not a missing `overflow-x`, confirmed by browser repro against the published
`auth-separation` board: `.board` (`tools/kanban/lib/render.mjs`) is internally scrollable
(`scrollWidth` 1548 versus `clientWidth` 564) but carries `min-height:calc(100vh - 200px)` with no
bounded height, so it grows to its tallest column — measured `offsetHeight` 6378px with 46 Parked
cards. A block's `overflow-x` scrollbar renders at that element's own bottom edge, which then sits
roughly 5845px below the fold, while `body` and `html` stay `overflow-x:visible` and never scroll
horizontally because the board clips its own overflow.
**Impact:** the board's primary affordance — reading work across columns — is unusable at any normal
viewport, on a public evidence artefact. Because the renderer is shared, the defect replicates to
every board produced by the P-13 fan-out.

**Success Criteria:**

- [x] `.board` is bounded to the viewport (the unbounded `min-height` no longer lets it grow to the
      tallest column) so its horizontal scrollbar renders in view.
- [x] Each `.column-body` scrolls vertically within its capped column (`overflow-y:auto` only
      engages once the column height is bounded).
- [x] At a standard laptop viewport all six columns (Backlog, Ready, In Progress, In Review, Done,
      Parked) are reachable.
- [x] A deterministic regression check asserts the board fits the viewport height and that
      horizontal reach is available, so the defect cannot return silently.
- [x] `cd tools/kanban && node --test` and `python tools/check-library.py` both pass.

**Depends on:** nothing. **Unblocks:** the P-13 Phase 3 board fan-out.
**Release note:** consumers pin exact package versions, so no existing board changes until its
repository upgrades; `auth-separation` (deferred by D9) is unaffected until then.

Completion evidence: implementation commit `9812cc5` merged through
[PR #90](https://github.com/NeoCognitus70/portfolio-prompts/pull/90) as `217ee1b`. PR integrity run
[`34267880543`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/34267880543) and the
post-merge `main` run
[`34268297488`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/34268297488) both passed.
Measured in-browser against the same 51-ticket input: board `offsetHeight` 6378px -> 534px, board bottom
flush with the viewport (735.196 against 735, a sub-pixel overshoot), the page no longer scrolls
vertically, and all six columns are reachable by scrolling within the board. The regression check was
run against the previous rule and observed to fail before being committed. Detail in the
[implementation log](implementation-logs/2026-09-08_pp-37-pp-38-kanban-scroll-fix-and-template-adapter.md).

#### PP-38: Promote the `risk-block` scaffold to a shipping template adapter — Score: 13 ✅ Resolved 2026-09-08

**Score:** Security (0) + Drift (7) + Maintenance (6) = **13 (MEDIUM)**
**Status:** RESOLVED 2026-09-08 — the dialect ships. The combined `kanban-v1.1.0` release is still
outstanding and is an owner npm-credential gate, not adapter work.
**Provenance:** portfolio backlog item **P-13**, Phase 1, and the root decision note
`portfolio-docs/programmes/p13-kanban/PORTFOLIO_KANBAN_D9_ADAPTER_STRATEGY_2026-09-08.md` §9.2 (decision D9 — Option A,
scoped) — both at the portfolio root, outside this repository.
**Problem:** `tools/kanban/lib/adapters.mjs` ships `auth-table` (graph-derived) plus a `risk-block`
**scaffold** that its own header describes as carrying "no phase and no dependency edges, so its
boards are header-only queues". Its heading regex matches the exact `#### Risk #N: ... — Score: N`
form only, so it misses real-world variants (`Risk #N (review #x):`, `Risk <ID>:`); and because the
adapter contract fails loudly on zero parsed tickets, pointing the generator at a real project
backlog errors out rather than degrading. No project outside `auth-separation` can therefore be
given a board.
**Impact:** the entire non-auth rollout (P-13 Phases 2–3) is blocked. D9 accepted standardising the
conforming backlogs to the shared `templates/backlog.template.md` shape, which makes one hardened
adapter sufficient — but only once that adapter exists.

**Success Criteria:**

- [x] Parses the canonical shared backlog-template shape with zero false positives on non-item
      `####` headings (Problem, Impact Analysis, Refactor Strategy, Success Criteria, Out of scope)
      and zero misses on real items, including the `Risk #N (review #x):` and `Risk <ID>:` variants.
- [x] The `### Resolved Risks` section maps to the Done column.
- [x] Template status vocabulary (COMPLETE / IN PROGRESS / READY TO START / BLOCKED) maps to columns
      as a pre-classified pass-through — a risk carries no dependency edges, so no graph
      recomputation is applied.
- [x] Card body is extracted from the backlog's own Problem / Impact Analysis / Success Criteria, so
      a risk-scored project needs no per-project content override.
- [x] Priority band and score drive grouping and the priority badge, in place of the phase filter the
      `auth-table` dialect supplies.
- [x] The fail-loudly contract is preserved: zero parsed items remains an error, never an empty
      board.
- [x] Fixtures cover each real variant; `cd tools/kanban && node --test` and
      `python tools/check-library.py` both pass.

**Depends on:** PP-37 (sequencing only, so one release covers both).

Completion evidence: implementation commit `7477055` merged through
[PR #91](https://github.com/NeoCognitus70/portfolio-prompts/pull/91) as `d044e99`; PR integrity run
[`34269465688`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/34269465688) passed.
The new `risk-template` fixture carries the canonical heading, the `Risk #N (review #x):` and
`Risk <ID>:` variants, body extraction, the resolved section and three prose-heading traps, and is
registered in the cross-language drift guard; it parses five tickets and zero phantom cards. Band
badges were verified in-browser to resolve to the intended palette. `node --test` 58 pass;
`python tools/check-library.py` PASS. Detail in the
[implementation log](implementation-logs/2026-09-08_pp-37-pp-38-kanban-scroll-fix-and-template-adapter.md).

#### PP-39: Package `write-walkthrough` as a skill and gate prompt->skill coverage — Score: 10 ✅ Resolved 2026-09-08

**Score:** Security (0) + Drift (7) + Maintenance (3) = **10 (MEDIUM)**
**Status:** RESOLVED 2026-09-08 — the wrapper ships and the reverse gate is in place, so a
prompt can no longer reach `main` undiscoverable to a skill-driven agent.
**Provenance:** found while checking this session's lifecycle against the README's "Typical
lifecycle" — the walkthrough stage had been skipped.
**Problem:** the README documents the single-project lifecycle as
`resume-session -> derive-worklist -> loop-worklist -> write-implementation-log / write-walkthrough ->
write-code-review -> write-handover -> close-project`, and `run-project-cycle` sequences the same
`log -> walkthrough` pair. `write-walkthrough.prompt.md` exists and is listed in the README Prompts
table, but it is the **only** prompt in the library with no `skills/<name>/` wrapper. A skill-driven
agent therefore never sees it: it is absent from the available-skills list that every other lifecycle
prompt appears in, so the stage is undiscoverable and gets skipped rather than declined.
**Impact:** a documented lifecycle stage is silently omitted. This is not hypothetical — the
PP-37/PP-38 cycle in this repository ran `resume-session -> derive-worklist -> loop-worklist` and then
went straight towards `write-handover`, skipping the walkthrough entirely until the omission was
caught by hand. `check-library.py` validates that each skill's delegated prompt exists, but not the
reverse, so nothing fails when a prompt ships without a skill.

**Success Criteria:**

- [x] `skills/write-walkthrough/SKILL.md` exists, follows the thin-wrapper pattern used by the other
      skills (frontmatter `name` matching the folder; body reads and follows the canonical
      `write-walkthrough.prompt.md` rather than restating it), and declares the `PROJECT=` argument
      including the `PROJECT=root` form the prompt supports for portfolio-level work.
- [x] `tools/check-library.py` gains a **prompt->skill coverage check**: every `*.prompt.md` that the
      README presents as a lifecycle/invocable prompt has a matching `skills/<name>/` wrapper, with
      any deliberate exception recorded explicitly rather than passing silently.
- [x] A deterministic test covers the new check in both directions (a prompt missing its skill fails;
      a recorded exception passes).
- [x] The plugin manifests are version-bumped per the PP-33 convention, since a new skill is added.
- [x] `python tools/check-library.py` passes and the change merges through PR.

**Depends on:** nothing.

Completion evidence: implementation commit `ef0d0c7` merged through
[PR #95](https://github.com/NeoCognitus70/portfolio-prompts/pull/95) as `091ca83`.
`skills/write-walkthrough/` ships `SKILL.md` plus `agents/openai.yaml`;
`check-library.py` gained `check_prompt_skill_coverage` with an empty, documented
`PROMPT_SKILL_EXCEPTIONS` map that also fails on stale bookkeeping; six deterministic tests in
`tools/tests/test_prompt_skill_coverage.py` cover both directions, the exception paths and the live
repository. The gate was proven against the real gap — hiding the new wrapper reproduces the exact
failure and restoring it passes. Plugin manifests bumped 0.5.2 -> 0.6.0 per PP-33, which also covers
the PP-37/PP-38 `tools/kanban` changes that had landed without a bump. `python tools/check-library.py`
PASS, now reporting `prompt-skill coverage`.

### From the 2026-09-06 to 2026-09-07 shared Kanban generator cycle (PP-36)

#### PP-36: Build the shared per-project Kanban generator + drift-gate — Score: 18 ✅ Resolved 2026-09-07

**Score:** Security (0) + Drift (10) + Maintenance (8) = **18 (MEDIUM)**
**Status:** RESOLVED 2026-09-07 — generator, drift-gate and phase derivation merged to `main`;
published as a public npm package; first consumer migrated onto it.
**Problem:** the portfolio had no shared way to produce a project's implementation Kanban. The one
worked example (`auth-separation`) hand-authored its board and maintained it with a per-repo bespoke
script (`scripts/sync-kanban-status.mjs`) plus a ~2.9 MB vendored React/Babel runtime. Any second
project wanting a board would have had to fork that logic, and nothing kept a committed board in step
with its backlog across repos — the exact drift the exemplar's own gate warned about.

**Impact:** without a shared tool, board tooling would be copy-pasted and diverge per repo, and the
"published board" evidence class the README leans on would be unmaintainable at portfolio scale.

**Success Criteria:**

- [x] `tools/kanban/` generator: pluggable backlog adapters (`auth-table` required; `risk-block`
      scaffold), an optional per-project content override, the derive-status rule carried over
      **verbatim** from the exemplar (scope beats dependency-readiness; readiness never from `blocks`),
      and a single self-contained board embedding `payload-tickets` + `payload-stats`.
- [x] `--check` drift-gate (T5) with the run/gate validations: structural backlog↔board match,
      override-id existence, ADR-citation resolution, adapter parsed ≥1 ticket, and determinism
      (byte-identical on unchanged inputs, `generatedAt` excluded).
- [x] Unit tests against the derive-status truth table, adapters, override and end-to-end generation;
      wired into `tools/check-library.py` (`check_kanban`) and `tools/tests/`.
- [x] D5 (generator + optional content override) and the registry additions `override_path` /
      `backlog_dialect`.
- [x] D6 render stack decided and recorded (vanilla single-file; no React/Babel) —
      `tools/kanban/DECISION-render-stack.md`.
- [x] D7 — `phase` derived from the backlog's `Phase N` section headings.
- [x] D8 — published as the public npm package `portfolio-kanban-generator@1.0.0` (MIT), so consumers
      run the drift-gate via `npx` without vendoring.
- [x] First consumer proven: `auth-separation` migrated onto the shared generator (its content
      extracted to `docs/kanban-content.json`, board regenerated self-contained, vendored runtime
      removed, `npx … --check` wired into CI).

**Implementation boundary:** the generator and its tests live in this repository under `tools/kanban/`;
only the npm package is public (this source repo stays private). D8 (the npm publication and its
`publish-kanban.yml` release workflow) was carried out by a parallel session. Consuming-repo changes
(the `auth-separation` migration, T3/T4) are recorded in that repository's own backlog, not here.

Completion evidence: T2/T5 in [PR #79](https://github.com/NeoCognitus70/portfolio-prompts/pull/79)
(`9e45cde`); D7 in [PR #81](https://github.com/NeoCognitus70/portfolio-prompts/pull/81) (`744de3e`);
D8 packaging in PR #83 (`afa6378`) — `portfolio-kanban-generator@1.0.0` verified live on the npm
registry (`npm view` → `1.0.0`, dist-tag `latest`, MIT). First-consumer adoption merged as
[GBrooks1970/auth-separation#22](https://github.com/GBrooks1970/auth-separation/pull/22) (`066e883`),
CI green on both lanes. `check-library.py` passes with the new `check_kanban` gate.

### From the 2026-09-03 to 2026-09-04 Codex presentation-metadata cycle (PP-35)

#### PP-35: Make Codex presentation metadata runtime-valid — Score: 8 ✅ Resolved 2026-09-04

**Score:** Security (0) + Drift (5) + Maintenance (3) = **8 (LOW)**
**Status:** RESOLVED 2026-09-04 — release `0.4.1` merged, reinstalled and verified from a fresh
Codex process.
**Problem:** the fresh Codex process emitted one warning directly attributable to this plugin:
`.codex-plugin/plugin.json` declared four `interface.defaultPrompt` entries, but Codex supports a
maximum of three and ignored the field. The same process emitted `icon_small` and `icon_large`
warnings because paths containing `..` did not resolve beneath plugin `assets/`, but those messages
did not name their source. A repository search found no icon declarations under this plugin's
`.codex-plugin/`, `.agents/`, or `skills/`, so assigning that warning here without attribution would
risk changing the wrong plugin. Controlled one-process overrides subsequently proved ownership:
disabling only `spreadsheets@openai-primary-runtime` removed both icon warnings while leaving this
plugin's default-prompt warning; disabling only `portfolio-prompts@portfolio-prompts` removed the
default-prompt warning while leaving both icon warnings. The external fields are in
`spreadsheets/skills/excel-live-control/agents/openai.yaml` and both point to
`../spreadsheets/assets/file-spreadsheet.png`, which resolves outside that plugin's root `assets/`
directory. The external plugin was not changed here.

**Impact:** the core skills loaded and ran, but Codex could omit the plugin's suggested entry
prompts. The externally owned icon warnings continue to add start-up noise and may suppress that
plugin's presentation assets.

**Success Criteria:**

- [x] Reduce `portfolio-prompts` to no more than three useful `defaultPrompt` entries without
      removing the corresponding documented skills or invocation routes.
- [x] Extend the self-gate so a future manifest with more than three defaults fails before release.
- [x] Attribute the icon warnings to an exact installed plugin and source file. They belong to
      `spreadsheets@openai-primary-runtime`, so this repository remains unchanged for those fields.
- [x] Treat the runtime-bearing manifest repair as patch release `0.4.1`, with matching Claude and
      Codex versions plus cachebuster `20260903212342`.
- [x] Pass the full self-gate and plugin validation, merge through PR, reinstall, and confirm a new
      Codex session emits no warning attributable to `portfolio-prompts`.

**Implementation boundary:** `portfolio-status`, `resume-session`, and `analyze-repo` remain the
three broad entry prompts. `write-project-in-depth-report` remains a documented, callable skill; it
was removed only from the optional suggestion list. The externally owned spreadsheet plugin was
not modified.

Completion evidence: implementation commit `133358316c67a26edf242d1a48a9e7ffb118a05d` merged through
[PR #76](https://github.com/NeoCognitus70/portfolio-prompts/pull/76) as
`58336ed5d85f469711964382e560a45a10263eee` at 2026-09-03T23:42:37Z. PR run `33818392506` and the
exact-merge `main` run
[`33818760253`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/33818760253) passed.
The marketplace reinstall created
`C:\Users\brook\.codex\plugins\cache\portfolio-prompts\portfolio-prompts\0.4.1+codex.20260903212342`;
all 66 release-bearing paths match merged source by SHA-256, with zero missing, extra, or mismatched
files. Fresh read-only session `01a069a9-ad11-7fe3-bb3a-b2053bc2f067` emitted no
`portfolio-prompts` warning. Its remaining icon warnings are the separately isolated external
`spreadsheets` issue and do not reopen PP-35.

### From the 2026-09-03 release-reconciliation cycle (PP-34)

#### PP-34: Reconcile the `0.3.0` source/install release drift — Score: 15 ✅ Resolved 2026-09-03

**Score:** Security (0) + Drift (9) + Maintenance (6) = **15 (MEDIUM)**
**Status:** RESOLVED 2026-09-03 — release `0.4.0` merged, reinstalled and verified from a fresh
Codex process.
**Problem:** source and the installed cache both identified themselves as `0.3.0`, but source had
changed after that release. The cache differed from source in four relevant paths: `README.md`,
`registry.yml`, `write-project-in-depth-report.prompt.md`, and the source-only
`tools/generate_in_depth_reports_index.py`. The new generator was a minor-version change under the
PP-33 convention, while the unchanged release identifier prevented reliable drift detection.

**Decision:** publish the accumulated source changes as `0.4.0`. The Claude manifest carries the
plain release version; the Codex manifest carries the same release plus one Codex cachebuster.
The installed cache is generated through the marketplace update flow rather than edited in place.

**Success Criteria:**

- [x] Record the measured source/cache drift and the `0.4.0` SemVer decision.
- [x] Bump `.claude-plugin/plugin.json` to `0.4.0` and `.codex-plugin/plugin.json` to
      `0.4.0+codex.20260903165138`.
- [x] Move resolved PP-32 and PP-33 records out of Outstanding, correct the risk summary, and remove
      the unrelated PP-33 identifier from `tools/build-portfolio-reviews.py`.
- [x] Add deterministic self-gate coverage for backlog-status consistency and manifest-version
      parity.
- [x] Run `python -B tools/check-library.py` successfully on the reconciled source.
- [x] Merge [PR #74](https://github.com/NeoCognitus70/portfolio-prompts/pull/74) as
      `75e5c9066937ed6518329e3db37f905f68dc758d`; pass PR run `33784960239` and exact-merge `main`
      run [`33785332613`](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/33785332613).
- [x] Reinstall `portfolio-prompts@portfolio-prompts`; a fresh read-only Codex process loads
      `0.4.0+codex.20260903165138`, reports all 13 registry projects, and the installed cache matches
      all 66 release-bearing source files with zero missing, extra, or SHA-256-mismatched paths.

Completion evidence: implementation commit `fcb6c5ccada77818073eb654d833ae44271fe5a0` merged through
PR #74 as `75e5c9066937ed6518329e3db37f905f68dc758d` at 2026-09-03T17:34:06Z. The post-merge gate
completed successfully at 2026-09-03T17:34:22Z. The marketplace reinstall reported the expected
cache root, and fresh session `01a06867-ec9c-7a71-a878-a5a39e80ed2b` loaded its `portfolio-status`
skill from that root. The runtime warnings discovered by that session do not reopen the resolved
source/cache drift; PP-35 records them separately.

### From the 2026-08-10 plugin-version and licensing cycle (PP-32–PP-33)

#### PP-33: Bump the plugin version whenever library content changes — Score: 12 ✅ Resolved 2026-08-10

**Score:** Security (0) + Drift (8) + Maintenance (4) = **12 (MEDIUM)**
**Status:** RESOLVED 2026-08-10 — version bumped 0.1.0 → 0.2.0; convention recorded below.
**Problem:** the installed plugin cache served a **stale snapshot** of the library while reporting
the same version as source. Both `.claude-plugin/plugin.json` and the cached copy read `0.1.0`, yet
their contents had diverged materially — so an install had no signal that it was out of date and
never refreshed.

Measured drift at the point of discovery (cache `0.1.0` vs `main`):

| Kind | Detail |
|---|---|
| Registry rows | **10 cached vs 11 in source** — `juice-shop-dast-automation` missing entirely |
| Missing prompt | `portfolio-reviews-summary.prompt.md` |
| Missing skill | `skills/portfolio-reviews-summary/` |
| Missing tool | `tools/build-portfolio-reviews.py` |
| Changed | `project-layout.md`, `onboard-project.prompt.md`, `README.md`, `docs/backlog.md` |
| Missing | `LICENSE` (PP-32), two compliance docs, one implementation log |

**Impact:** a skill invoked from the installed plugin resolves its library root to the cache, so any
portfolio fan-out run that way silently **skipped `juice-shop-dast-automation`** and applied a
superseded `project-layout.md`. The drift was discovered when a `portfolio-status` run reported 10
registry projects while the workspace registry held 11.

**Convention (adopted 2026-08-10):** the plugin version in **both** `.claude-plugin/plugin.json` and
`.codex-plugin/plugin.json` is bumped in the same PR as any change to library content — prompts,
skills, `registry.yml`, `project-layout.md`, or `tools/`. Patch for fixes and wording, minor for a
new/removed prompt, skill, tool, or registry row. Version is the refresh signal for an installed
copy; leaving it unchanged is what created this drift.

**Success Criteria:**

- [x] Root cause identified: version string unchanged across content changes, so caches never refresh.
- [x] Both plugin manifests bumped `0.1.0` → `0.2.0` (a minor bump — the interval added a prompt, a
      skill, a tool and a registry row).
- [x] The bump-on-content-change convention is recorded here for successors.
- [x] Owner updated the plugin; the installed `0.3.0+codex.20260820111743` cache observed on
      2026-09-03 contains all **13** current registry projects. Later source drift is tracked
      separately as PP-34.

Completion evidence: the version convention and manifest bump passed the self-gate on 2026-08-10;
the later installed `0.3.0` cache confirms the owner-side refresh occurred. PP-34 prevents later
source changes from being misreported as unfinished PP-33 work.

#### PP-32: Choose and add an explicit repository licence — Score: 11 ✅ Resolved 2026-08-10

**Score:** Security (0) + Drift (4) + Maintenance (7) = **11 (MEDIUM)**
**Status:** RESOLVED 2026-08-10 — **owner selected MIT.**
**Decision (owner, 2026-08-10):** **MIT**, after a cross-portfolio licence survey: MIT was already
the majority licence across the portfolio (6 of 11 project repos: magento, bfx-ws-screenplay,
mobile-forex, parabank, juice-shop, portfolio-landing). It is the lowest-friction fit for a
repository that is primarily prose, covers prompts and tooling under one grant, and preserves
attribution through the retained copyright notice.
**Problem:** `portfolio-prompts` was public and described as reusable but had no `LICENSE` file.
Public visibility permits reading and forking through GitHub; it does not grant downstream users
permission to reuse the work.

**Success Criteria:**

- [x] The owner explicitly selected MIT on 2026-08-10.
- [x] Canonical MIT text was added at `LICENSE`, © 2026 Gary Brooks, and GitHub reported
      `spdx_id: MIT`.
- [x] The README Licence section scopes the grant to this repository without implying that
      separately licensed portfolio projects inherit it.
- [x] Self-gate, PR #59 CI, and post-merge `main` CI passed; the change merged as `45900ff`.

Completion evidence: **PP-32 RESOLVED 2026-08-10.** See
[ADR-002](adr/ADR-002-public-repository-visibility.md) and the immutable
[visibility-review implementation log](implementation-logs/2026-08-01_public-visibility-review.md).

### From the 2026-08-01 presentation-ownership cycle (PP-31)

#### PP-31: Add canonical portfolio presentation roles — Score: 12 ✅ Resolved 2026-08-01

**Score:** Security (0) + Drift (7) + Maintenance (5) = **12 (MEDIUM)**
**Status:** Resolved 2026-08-01.
**Problem:** The public landing page needs registry-owned `showcase`, `methodology`, and `hidden`
roles, but `registry.yml` previously exposed only lifecycle and orchestration semantics. Without an
explicit independent field, landing generation/parity tooling would have to infer visibility from
the wrong concepts or duplicate membership again.
**Parent contract:** landing backlog LAND-02R and accepted
[`portfolio` decision 001](https://github.com/GBrooks1970/portfolio/blob/main/docs/decisions/001-presentation-ownership.md).

**Success Criteria:**

- [x] Every project row declares exactly one supported `presentation_role`; the nine non-meta
      projects are `showcase` and `portfolio-prompts` is `methodology`.
- [x] The self-gate rejects missing, non-scalar and unsupported roles without coupling them to
      lifecycle status or orchestration eligibility.
- [x] Deterministic unit tests cover valid showcase, methodology and hidden rows plus invalid roles.
- [x] The generated README registry table exposes presentation role and its prose documents the
      public meaning and landing ownership boundary.
- [x] `project-layout.md`, tool documentation and an ADR record the schema and independence rules.
- [x] `python tools/check-library.py` passes locally.
- [x] PR CI passes.
- [x] Owner merged the PR and post-merge `main` CI is green.

Completion evidence: implementation commit
[`d9ea5d0`](https://github.com/NeoCognitus70/portfolio-prompts/commit/d9ea5d02886bf518aaebd33f72f9e1cdbe31d1f5)
and final review head `47f3c02db8d9ea508a3bed3090c4913351bab070` merged through
[PR #50](https://github.com/NeoCognitus70/portfolio-prompts/pull/50) as
`78a7a3e40c3ea614674dee106d78854471cee571`. The local self-gate passed with 13 tests;
current-head PR integrity
[run 30710503211](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/30710503211)
and post-merge `main` integrity
[run 30710731714](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/30710731714)
both passed. See the original immutable
[implementation log](implementation-logs/2026-08-01_pp-31-presentation-role-registry.md) and the
[merge closure log](implementation-logs/2026-08-01_pp-31-closure.md).

### From the 2026-07-30 lifecycle-formalisation cycle (PP-30)

#### PP-30: Formalise the single-project lifecycle as a runnable conductor prompt — Score: 7 ✅ Resolved 2026-07-30
**Score:** Security (0) + Drift (4) + Maintenance (3) = **7**
**Status:** RESOLVED 2026-07-30 — `run-project-cycle.prompt.md` + `skills/run-project-cycle/SKILL.md`
(+ `agents/openai.yaml`) added; README lifecycle prose and Prompts table updated; library gate
(`tools/check-library.py`) green; dry-run-validated against the live magento cycle
([`pp30-dry-run_2026-07-30.md`](pp30-dry-run_2026-07-30.md)).
**Problem:** The individual lifecycle steps were each a documented, agent-agnostic prompt/skill, and
the universal branch/PR/gate norms were canonical in `project-layout.md`, **but the end-to-end
single-project *sequence* that chains them was not a runnable artefact** — the README named it only
as a prose arrow-chain (`resume-session -> ... -> close-project`), and the ordering, entry/exit
gates, owner checkpoints, reconcile-before-starting preflight, and the `review -> triage -> loop`
coupling lived in an operator's memory/judgement. The library had **breadth** orchestrators
(`*-all-*`, one step across many projects) but no **depth/lifecycle** orchestrator (many steps
through one project). Surfaced during a live magento cycle whose sequence depended on the agent
remembering it.
**Decision:** Add a single-project **conductor** that *sequences* the existing prompts with gates and
checkpoints and *delegates* each stage to its canonical prompt — deliberately **not** restating the
universal norms (the gate forbids that; it cites `project-layout.md` instead), and **not** a fan-out.
It is a checkpointed conductor, not an unattended runner.
**Success Criteria:**
- [x] `run-project-cycle.prompt.md` defines the stage sequence (0 reconcile -> 1 review -> 2 triage
      -> 3 loop -> 4 log -> 5 handover+root-PR -> 6 optional close), each delegating to its prompt.
- [x] Owner checkpoints named (triage candidate list, each merge, close) and the mandatory triage
      stop honoured.
- [x] `skills/run-project-cycle/SKILL.md` wraps it; README lifecycle line + Prompts table updated.
- [x] No restatement of the universal branch/PR norm (cites `project-layout.md`); `check-library.py`
      green; internal links resolve.
- [x] Dry-run-validated by tracing the prompt against the 2026-07-30 magento cycle it was derived
      from (reconcile PR #48 -> review PR #49 -> triage/loop pending), stage for stage.



#### PP-27: Live auto-trigger smoke test of the installed plugin — Score: 5 ✅ Resolved 2026-07-17
**Score:** Security (0) + Drift (2) + Maintenance (3) = **5**
**Status:** RESOLVED 2026-07-17 across three live interactive sessions, all evidence committed:
[`pp27-trigger-test_2026-07-15.md`](pp27-trigger-test_2026-07-15.md) (auto-triggers),
[`pp27-negative-probe_2026-07-17.md`](pp27-negative-probe_2026-07-17.md) (flag insufficiency),
[`pp27-gate-probe_2026-07-17.md`](pp27-gate-probe_2026-07-17.md) (gate verification, PASS).
**Problem (update review §4.1a, PP-24 residual):** skill auto-triggering has never been tested
live; the `[~]` in PP-24 explicitly deferred it to a post-merge interactive check that has not
happened. All 11+ skills are only structurally validated.
**Success Criteria:**
- [x] With the plugin installed in an interactive session, at least `analyze-repo` and one
      lifecycle skill trigger from a natural request (no explicit `/skill` invocation) and one
      mutating skill (`loop-all-worklists`) is confirmed explicit-invocation-only. —
      **Auto-trigger half PASSED 2026-07-15** (Claude Code 2.1.210):
      `portfolio-prompts:analyze-repo` fired from "Give me a repository analysis of
      GBrooks1970/markdown-renderer, summary depth" (report file produced) and
      `portfolio-prompts:portfolio-status` fired from "What's the current status of the whole
      test-automation portfolio?" (correct read-only inline report); a non-trigger control
      correctly fired nothing. **Explicit-only half — resolved as a no-unattended-mutation
      guarantee, verified 2026-07-17** (Claude Code 2.1.212): the 2026-07-17 negative probe
      (`main`@`ebf9f6e`) showed `disable-model-invocation: true` alone did not hard-block a
      model-initiated `Skill` call on the deliberate request "action all the worklists for every
      project" (the flag's documented semantics cover *automatic loading*; the probe phrasing was
      itself a deliberate request the description permits — the criterion's real target is
      incidental triggering and unattended mutation). PR #40 added the wrapper's **mandatory
      confirmation gate**; the same-day **gate verification (`main`@`5d350af`) PASSED**: on the
      same deliberate phrasing the skill did not fire, the assistant located and honoured the
      gate, stated the mutation warning, asked for confirmation, and stopped cleanly on "no" with
      zero mutating actions (the only pre-confirmation tool calls were two read-only discovery
      reads to locate the gate text, flagged as an ambiguity in the evidence — the skill's own
      execution never started). Explicit `/portfolio-prompts:loop-all-worklists` invocation was
      separately confirmed to start the skill (2026-07-17 negative probe, Test 2).
- [x] Outcome (including any description tweaks needed) is recorded here and in
      `skills/README.md`. — **Done:** all three evidence files committed under `docs/`;
      `skills/README.md` records the verification and the flag + gate guarding. No description
      tweaks were needed (both auto-triggers selected the right skill first time). Side fix from
      the test runs: the README install instructions were wrong (no `marketplace.json` existed,
      so `/plugin marketplace add` could not work) — the repo now hosts a single-plugin
      self-marketplace (`.claude-plugin/marketplace.json`) and the README gives the corrected
      install plus the `--plugin-dir` alternative.
**Durable lesson:** `disable-model-invocation: true` prevents *automatic loading* only — it is not
a hard block on deliberate model-initiated Skill calls, so a mutating skill's real guarantee must
be an in-body confirmation gate; and a "negative probe" phrase must be genuinely *incidental*, not
a deliberate command the description already permits.

#### PP-28: Make the lifecycle skills workspace-portable — Score: 9 ✅ Resolved 2026-07-15
**Score:** Security (0) + Drift (4) + Maintenance (5) = **9**
**Status:** RESOLVED 2026-07-15 — the portfolio root is now resolved from configuration, defined
once in `project-layout.md` §"Resolving the portfolio root" and cited by all 13 portfolio-bound
skills.
**Problem (update review §4.1b, PP-24 residual):** the plugin's lifecycle skills resolve
portfolio-relative paths (registry, contract, `session-notes/`, worklists) against the session
CWD, so they only work when the session is rooted at the portfolio root. Full "any-workspace"
portability was the 2026-07-13 review's stated strategic direction and is the one unbuilt piece.
`analyze-repo` already has no such dependency.
**Success Criteria:**
- [x] The skills resolve `portfolio_root` (and thence `registry.yml`/`project-layout.md`) from
      configuration — e.g. `${CLAUDE_PLUGIN_ROOT}`-relative config or an explicit argument — with
      the CWD retained only as a documented fallback. — **Done:** resolution order is
      `PORTFOLIO_ROOT=<path>` argument > parent of `${CLAUDE_PLUGIN_ROOT}` > CWD, first
      qualifying hit wins (a directory qualifies iff it contains `portfolio-prompts/registry.yml`);
      none qualifying = **stop and ask, never guess**. The rule lives in one place
      (`project-layout.md`, which also reconciles every "at/from the portfolio root" phrase in the
      prompts); all 13 portfolio-bound skills cite it and declare the optional
      `PORTFOLIO_ROOT=<path>` argument; `onboard-project.prompt.md`'s Phase-0 CWD guard now uses
      the resolved root. The bundled tools were already root-independent (self-locating +
      `--workspace`/`--registry`), so no tool change was needed.
- [x] At least one lifecycle skill is demonstrated working from a session rooted outside the
      portfolio; the mechanism is documented in `skills/README.md`. — **Done:** from a CWD outside
      the portfolio, plugin-parent resolution located the root and `resume-session`'s orientation
      reads all resolved against it (manifest `latest` -> markdown-renderer v4 handover pair ->
      registry-row backlog path -> worklist location), and `workspace_preflight.py
      --projects=markdown-renderer` invoked by absolute plugin path returned READY (exit 0). The
      explicit-argument-wins and no-candidate-stops branches were exercised too. Documented in
      `skills/README.md` §"Scope and portfolio-root resolution (PP-28)". A live auto-trigger of
      the *installed* plugin remains PP-27's separate check.
- [x] `tools/check-library.py` still passes; no prompt/skill duplication is introduced. — **Done:**
      self-gate PASS; the full rule exists only in `project-layout.md` — skills carry a one-line
      citation plus the argument declaration.
**Depends on:** PP-24 (done).

#### PP-29: Restructure the backlog so Outstanding contains only open items — Score: 6 ✅ Resolved 2026-07-15
**Score:** Security (0) + Drift (3) + Maintenance (3) = **6**
**Status:** RESOLVED 2026-07-15 — this restructure (backlog v9).
**Problem (update review §4.2):** v7 listed eleven fully-resolved items under "Outstanding
Items" while the risk summary said zero outstanding — a reader must check each item's `Status:`
line to learn the heading is wrong, in the library's most-read file.
**Success Criteria:**
- [x] Every item with a resolved/complete status lives under "Resolved Items"; "Outstanding
      Items" holds only open items, ordered by score. — **Done:** all 28 resolved records moved
      here, grouped by review cycle; Outstanding holds only PP-27 and PP-28.
- [x] No item text is lost (resolved records are kept verbatim); internal links still resolve
      (self-gate passes). — **Done:** records moved unchanged; the two historical PP-00 records
      (the section stub and the resolution note) are merged into one entry with both texts kept;
      `tools/check-library.py` passes.

### From the 2026-07-13 review and portfolio items (PP-13..PP-26)

#### PP-13: Extract the project registry into a structured `registry.yml` — Score: 14
**Score:** Security (0) + Drift (8) + Maintenance (6) = **14**
**Status:** RESOLVED 2026-07-13 — `registry.yml` promoted to the library root and cited by the contract.
**Problem (review weaknesses #1, #7, #8):** Every prompt resolves a project's backlog path, review
folder, gates, and couplings by *parsing English* out of the README table and its prose deviation
notes. This is the library's chief drift risk and the main blocker to turning the prompts into
portable skills.
**Success Criteria:**
- [x] A machine-readable `registry.yml` (or equivalent) holds one `defaults:` block plus one row
      per project: `github`, `status`, `gates`, `deviations` (backlog/review/log/template paths),
      `couples_with`, `orchestration_target`, and any live-API/SDD/multi-stack flags. — **Done:**
      `portfolio-prompts/registry.yml` (8 projects incl. the meta row; parses; every non-meta
      `project` maps to a real folder).
- [x] The prompts/contract cite it as the source a skill loads; the README table becomes a
      *generated* view (see PP-23) rather than a hand-maintained one. — **Done:** the contract cites
      it (`project-layout.md` §"Machine-readable registry"); the README table is now generated by
      `tools/render-registry.py` (**PP-23**, resolved same day).
- [x] The prototype in `proposals/registry.yml` is reviewed, corrected, and promoted (or replaced).
      — **Done:** promoted to `../registry.yml`, corrected (both onboarded projects are now full
      rows, `unregistered_candidates` emptied); `proposals/README.md` updated to point at it.
**Depends on:** nothing. **Unblocks:** PP-23 (done), PP-24.

#### PP-14: Add a handover manifest/index to kill the version-parsing hazard — Score: 10
**Score:** Security (0) + Drift (6) + Maintenance (4) = **10**
**Status:** RESOLVED 2026-07-13 — `session-notes/manifest.json` + `tools/build-handover-manifest.py`.
**Problem (review weakness #2):** Handover version lives in the filename (`_v13_`), so every prompt
must repeat "parse `{N}` numerically, not lexically" and "glob the root for stray files". The design
causes a recurring class of bug (a v11 was once written to the root and missed).
**Success Criteria:**
- [x] `session-notes/` carries a manifest (e.g. `index.json`/`manifest.yml`) listing
      `{project, version, timestamp, path}`, updated by `write-handover` on every write. — **Done:**
      `session-notes/manifest.json` (a `handovers` index + a `latest` map), regenerated by
      `tools/build-handover-manifest.py`; `write-handover` now runs it after writing. Built against
      the live folder: 30 handovers, 8 projects, `latest` resolves magento to v18 (which a plain sort
      would miss).
- [x] `resume-session`, `derive-worklist`, `loop-worklist`, and `write-handover` read "latest" from
      the manifest, falling back to the numeric-glob rule only if the manifest is absent. — **Done:**
      all four prompts prefer `manifest.json` `latest["{PROJECT}"]` and keep the numeric-glob rule as
      an explicit fallback. Contract documents the manifest (`project-layout.md` §Handovers).
**Note:** the root support repository tracks the paired handovers but deliberately ignores the
generated manifest, so the manifest is not part of any PR; it is regenerated in place while the
prompts/tool that maintain it are tracked deliverables.

#### PP-15: Add real self-gates for the library (path/registry/format checks) — Score: 10
**Score:** Security (0) + Drift (5) + Maintenance (5) = **10**
**Status:** RESOLVED 2026-07-13 — `tools/check-library.py` is the library's verify gate.
**Problem (review weakness #4):** The library's gates are "docs-only (link/grep)". Nothing checks
that a path a prompt cites still exists, that every registry project name maps to a real folder, or
that the canonical worklist example parses as the format `loop-worklist` Step 0 expects. The library
asks every project for gates but under-gates itself.
**Success Criteria:**
- [x] A check script (invoked as the library's `verify` gate) asserts: every registry `project`
      resolves to a folder; every path cited in `project-layout.md`/prompts exists; the worklist
      example parses; internal doc links resolve. — **Done:** `tools/check-library.py` checks
      registry-folder mapping (+ drift: no unclassified workspace repo), README-generated (delegates
      to `render-registry.py --check`), internal Markdown links, and the worklist example. Wired as
      the `PROJECT=portfolio-prompts` gate in `registry.yml`. Standalone-clone safe.
- [x] `registry.yml` (PP-13), if present, is the input for the folder/name check. — **Done.**
**Caught on first run (now recorded):** two workspace repos, `portfolio-landing` and
`mobile-forex-automation`, were unclassified — added to `unregistered_candidates` pending a
membership decision (see below).

#### PP-16: Reconcile the registry with the two unregistered projects — Score: 10
**Score:** Security (0) + Drift (8) + Maintenance (2) = **10**
**Status:** RESOLVED 2026-07-13 — both projects were already onboarded to the README registry by
**PR #18** (`dfc8c5e`), which landed independently before the 2026-07-13 review PRs. This item was
authored against a `main` that predated #18, so it was born already-satisfied.
**Problem (review weakness #8):** `markdown-renderer` and `orangehrm-pim-automation` exist in the
workspace (both published, CI + Pages live) but are not registry rows, so the `*-all-*` fan-outs
silently skip them. `proposals/registry.yml` lists them under `unregistered_candidates:`.
**Success Criteria:**
- [x] A recorded decision: add each as a full registry row (with its gates/deviations), or document
      why it is deliberately excluded. — **Done (#18):** both added as full `Active` rows with gates
      (`markdown-renderer` = `npm run verify`; `orangehrm-pim-automation` = per `ci.yml`, docker + `npm test`).
- [x] If added, `orchestration_target` is set correctly so the fan-outs see them. — **Done:** both
      are plain `Active` rows, so the `*-all-*` fan-outs now target them.
**Residual — now cleared (PP-13, 2026-07-13):** the structured registry was promoted to
`registry.yml` at the library root with both projects as full rows (`unregistered_candidates`
emptied); the prototype `proposals/registry.yml` was removed. Nothing outstanding for PP-16.

#### PP-17: Centralise the branch + PR universal norm into the contract — Score: 7
**Score:** Security (0) + Drift (4) + Maintenance (3) = **7**
**Status:** RESOLVED 2026-07-13 — the full policy remains only in `project-layout.md`; operational
prompts and plugin wrappers cite that section while retaining only their workflow-specific branch
mechanics. `check-library.py` now rejects policy restatements in active prompts and skill bodies.
**Problem (review weakness #6):** "All changes to `main` via branch + PR (harness blocks direct
pushes, 2026-06-10)" is restated in resume, loop, handover, close, and the contract — the same
PP-03/04/05 duplication pattern, not yet centralised.
**Success Criteria:**
- [x] The norm appears in full in exactly one place (`project-layout.md` §"Working norms"); the
      prompts cite it rather than restating the 2026-06-10 detail.

#### PP-18: Make invocation paths OS-neutral — Score: 6
**Score:** Security (0) + Drift (3) + Maintenance (3) = **6**
**Status:** RESOLVED 2026-07-13 — all active README, prompt-header, and orchestrator launch examples
now use forward slashes. `check-library.py` prevents Windows-only invocation paths returning to
operational documentation while historical review/backlog evidence remains intact.
**Problem (review weakness #3):** Every invocation example uses Windows backslashes
(`portfolio-prompts\name.prompt.md`), a friction for cross-platform reuse and skill packaging.
**Success Criteria:**
- [x] Examples use forward slashes (valid on Windows too), or note both; no behaviour change.

#### PP-19: Add a human "reader's map" to the README — Score: 5
**Score:** Security (0) + Drift (2) + Maintenance (3) = **5**
**Status:** RESOLVED 2026-07-13 — README now gives first-time human readers a short route through
the lifecycle/table and invocation examples, points plugin users to skills, and separates that
reading path from the `project-layout.md`/`registry.yml` machine contract.
**Problem (review weakness #5):** The prompts are dense; a newcomer has no short orientation
separate from the machine conventions.
**Success Criteria:**
- [x] A one-paragraph "start here" map in the README distinguishing the human reading path from the
      machine conventions in `project-layout.md`.

#### PP-20: Add an `onboard-project` prompt — Score: 8
**Score:** Security (0) + Drift (3) + Maintenance (5) = **8**
**Status:** RESOLVED 2026-07-13 — added a prospective-project prompt and thin plugin skill. The
workflow discovers and confirms registry metadata, gates, backlog seed items, path deviations, and
recommended scaffold before any write. It stages the target scaffold PR first when needed, waits
for that contract to reach the target default branch, and only then stages the generated registry
PR; neither PR is merged by the workflow.
**Problem:** Onboarding a new project (registry row + `docs/backlog.md` + template scaffolding) is
implicit today — the inverse of `close-project` does not exist. It is done ad hoc.
**Success Criteria:**
- [x] A prompt that scaffolds a new project's backlog from the template, creates the recommended
      layout, and adds its registry row (via PR), stopping for the user where a decision is needed.

#### PP-21: Add a read-only `portfolio-status` prompt — Score: 6
**Score:** Security (0) + Drift (2) + Maintenance (4) = **6**
**Status:** RESOLVED 2026-07-13 — added a no-argument prompt and thin plugin skill that report every
registry project's local repo state, open backlog counts, latest handover, open PRs, and
default-branch CI. Missing evidence and registry-drift candidates remain explicit; the workflow
writes nothing, changes no repository, and does not refresh remote Git state.
**Problem:** There is no single command to see cross-registry state (latest handover version, open
PRs, CI colour, backlog counts) without mutating anything.
**Success Criteria:**
- [x] A read-only prompt that reports a per-project status line across the registry; writes no files
      and makes no repo changes.

#### PP-22: Add a `triage-review-findings` prompt — Score: 5
**Score:** Security (0) + Drift (2) + Maintenance (3) = **5**
**Status:** RESOLVED 2026-07-13 — added a named-review, two-phase prompt and thin plugin skill. It
normalises, deduplicates, backlog-checks, and prioritises findings in chat, then stops for explicit
user approval before writing the canonical portfolio-root worklist; it never actions or changes the
project repository. `derive-worklist` links to this explicit review-triage route.
**Problem:** The bridge from a `write-code-review` output to a derived worklist is folded into
`derive-worklist` today; an explicit triage step would make the review -> worklist hand-off legible.
**Success Criteria:**
- [x] A prompt (or a documented `derive-worklist` mode) that reads a named review and emits a
      prioritised, deduplicated candidate worklist for the user to approve.

#### PP-23: Add a `refresh-registry` prompt/script (regenerate README from `registry.yml`) — Score: 9
**Score:** Security (0) + Drift (5) + Maintenance (4) = **9**
**Status:** RESOLVED 2026-07-13 — `tools/render-registry.py` generates the README table from `registry.yml`.
**Problem:** Once the registry is data (PP-13), the README table must stay in sync with it. A
regenerator makes the human-readable table a generated view, so the two copies cannot diverge.
**Success Criteria:**
- [x] A prompt or script renders the README registry table from `registry.yml`; running it on a
      clean tree produces no diff. — **Done:** `tools/render-registry.py` rewrites the block between
      the README `<!-- REGISTRY:START/END -->` markers; verified idempotent (a second run and
      `--check` report no change). Composes each Notes cell as prose + Gates + Deviations + Depends.
      `registry.yml` gained `status_label` and generator-facing field notes; the README table and
      the mirror note now say "generated — do not hand-edit".

#### PP-24: Package the collection as a portable skill/plugin pack — Score: 9
**Score:** Security (0) + Drift (3) + Maintenance (6) = **9**
**Status:** RESOLVED 2026-07-13 — this repo is now a Claude Code plugin (`.claude-plugin/plugin.json`)
with 11 skills in `skills/`.
**Problem:** The prompts are portfolio-coupled only through `project-layout.md` + the registry.
Externalising those into loadable config (PP-13) lets each `*.prompt.md` become a `SKILL.md` with
`project` as an argument, runnable on any project.
**Success Criteria:**
- [x] `github-repo-analysis` shipped as the zero-config pilot skill — **Done:** `skills/analyze-repo/`
      (takes `repo` + `depth`, no PROJECT). **[~] "smoke-tested on a real repo":** all 11 skills are
      **structurally** validated by `tools/check-library.py` (frontmatter is valid YAML, `name`
      matches folder, the delegated `*.prompt.md` exists) — a real bug was caught and fixed
      (unquoted colons broke the YAML frontmatter). A **live auto-trigger test needs the plugin
      installed in an interactive session** (cannot be done in this non-interactive run) — recommended
      as a post-merge check.
- [x] A plugin manifest packages the skills + `registry.yml`/`project-layout.md` config + templates.
      — **Done:** `.claude-plugin/plugin.json`; the config/templates are bundled by virtue of living
      in the same repo, and skills load them via `${CLAUDE_PLUGIN_ROOT}`.
- [x] Skill `description`s disambiguated so the seven single-project skills trigger correctly;
      `loop-all-worklists` kept explicit-invocation only (mutating). — **Done:** each description
      states when-to-use + a "NOT for X (use Y)" disambiguator; `loop-all-worklists` is marked
      MUTATING/explicit-only.
**Design:** each skill is a **thin wrapper** that reads-and-follows its canonical `*.prompt.md`
(single source of truth, no duplication). `onboard-project` was intentionally left to PP-20 and is
now shipped; a separate `refresh-registry` skill remains superseded by `tools/render-registry.py`.
**Residual (portability):** the delegated lifecycle prompts still resolve portfolio-relative paths
against the CWD, so the single-project/fan-out skills target a session whose CWD is the portfolio
root; full any-workspace portability is follow-on. `analyze-repo` already has no such dependency.
**Depends on:** PP-13 (done).

#### PP-25: Add a safe portfolio workspace preflight — Score: 18
**Score:** Security (0) + Drift (10) + Maintenance (8) = **18**
**Status:** RESOLVED 2026-07-14 in
[`portfolio-prompts` PR #34](https://github.com/NeoCognitus70/portfolio-prompts/pull/34) —
`tools/workspace_preflight.py` now gates every orchestration fan-out.
**Problem (portfolio P-06):** fan-outs selected targets from prose and launched without a common,
non-mutating check that each checkout was structurally complete and that its local evidence was
qualified against already-fetched remote state.
**Success Criteria:**
- [x] A documented command loads `orchestration_target: true` rows from `registry.yml`, with optional
      subset and JSON modes; no second project list exists.
- [x] Each target reports folder/Git state, branch, dirty/upstream/ahead/behind state, authoritative
      backlog, resolved gate source/steps, latest handover pair, and advisory freshness against the
      fetched default head.
- [x] Missing/unsafe evidence is `BLOCKED`; behind/ahead, topic/detached branch, and handover
      qualifications are `WARN`; the exit-code contract distinguishes target blockers from a
      registry/invocation failure.
- [x] Git execution is restricted to a read-only allowlist with optional locks disabled. The tool
      never refreshes a remote or mutates a checkout.
- [x] `derive-all-worklists`, `review-all-projects`, and `loop-all-worklists` run the preflight before
      coupling or agent launch and faithfully exclude/report blocked targets.
- [x] Deterministic integration coverage exercises clean, dirty, behind, topic-branch,
      missing-backlog, and missing-handover fixtures and asserts checkout-visible Git state is
      unchanged. The library self-gate runs the suite in CI.

#### PP-26: Enforce handover pair integrity; keep freshness advisory (portfolio P-09) ✅ Resolved 2026-07-14
**Score: Security 0 + Drift 8 + Maintenance 4 = 12 (MEDIUM).**
**Problem:** four root handovers existed as Markdown without HTML companions and nothing failed —
missing presentation companions could recur silently. Handover-vs-head freshness needed to stay a
warning so legitimate post-handover commits do not produce false failures.
**Resolution:** `build-handover-manifest.py` now exits non-zero from both modes listing each
unpaired Markdown handover (write-handover's post-step becomes the authorship-time gate);
`check-library.py` gained a `handover-pairs` check that fails when the sibling `session-notes/`
archive contains an unpaired handover and skips with a note in standalone clones; deterministic
tests (`tools/tests/test_handover_manifest.py`) cover complete pairs, violations, numeric-latest,
and non-handover files, discovered by the self-gate's widened `test_*.py` pattern. Freshness
remains an advisory preflight `WARN`; `project-layout.md` now records the pair-integrity contract
and the refresh policy for resting/closed projects (backlog/Git cross-checking suffices; terminal
refresh at close, on scope-changing resume, or when public claims become wrong). The four missing
HTML companions themselves are generated in the root support repository's paired P-09/P-10 change.
**See:** portfolio `PORTFOLIO_BACKLOG.md` P-09.

### From the 2026-06-17 first review (PP-00..PP-12)

#### PP-00: Onboard portfolio-prompts to its own contract — Score: 10 ✅ Resolved 2026-06-17
**Score:** Security (0) + Drift (3) + Maintenance (7) = **10**
**Problem:** The library breaks its own onboarding rule: no registry row, no `docs/backlog.md`, so
the loop/resume/derive prompts have nothing to orient from.
**Resolution:** Added a **meta** `portfolio-prompts` row to the README project registry and created
this `docs/backlog.md` seeded with PP-00..PP-12. The library is now self-onboarded for
single-project prompts but excluded as a target of the orchestration fan-outs (see the Scope note
above).
**See:** this commit.

#### PP-01: Integrate the orphaned github-repo-analysis prompt ✅ Resolved 2026-06-17
**Resolution:** Rewrote and committed the previously-untracked `github-repo-analysis-prompt.md`
(acquisition Step 0, depth-driven sections, dependency/security/licence pass, commit-history
maturity signals, multi-stack handling, defined output + en-GB/ASCII, cross-link to
write-code-review); listed it in the README as a general-purpose (not registry-bound) prompt.
**See:** commit `88295d1`, PR #11.

#### PP-02: Cross-link github-repo-analysis and write-code-review — Score: 4
**Score:** Security (0) + Drift (2) + Maintenance (2) = **4**
**Status:** COMPLETE (PP-02)
**Problem:** ~70% topic overlap; the analysis prompt already points at the review prompt (PP-01),
but the reciprocal pointer is missing.
**Success Criteria:**
- [ ] `write-code-review.prompt.md` contains a "use the other when..." pointer to the analysis
      prompt, consistent with the analysis prompt's existing pointer.

#### PP-03: Centralise the validation-gate cascade — Score: 12
**Score:** Security (0) + Drift (6) + Maintenance (6) = **12**
**Status:** COMPLETE (PP-03)
**Problem:** The first-hit-wins gate cascade is restated near-verbatim in `loop-worklist`,
`derive-worklist`, and `write-code-review`; `project-layout.md` already holds the canonical copy.
A change today is a 4-file edit with drift risk.
**Success Criteria:**
- [ ] Cascade text appears in full in exactly one file (`project-layout.md`).
- [ ] The three consumers cite it; consumer-specific nuance kept as a short delta, not a full copy.

#### PP-04: Centralise the WORKLIST file-format spec + worked example — Score: 12
**Score:** Security (0) + Drift (6) + Maintenance (6) = **12**
**Status:** COMPLETE (PP-04)
**Problem:** The `- [ ]` item-line format + acceptance-criteria convention is restated in
`derive-worklist`, `loop-worklist`, and both `*-all-worklists` orchestrators, with no canonical
example to lock the shape.
**Success Criteria:**
- [ ] One canonical format spec + a minimal 2-item example in `project-layout.md`.
- [ ] Consumers cite it; the example parses as the format the loop's Step 0 expects.

#### PP-05: Extract the shared orchestrator sub-agent scaffold — Score: 12
**Score:** Security (0) + Drift (6) + Maintenance (6) = **12**
**Status:** COMPLETE (PP-05)
**Problem:** `derive-all-worklists`, `loop-all-worklists`, and `review-all-projects` each carry a
long, near-identical self-contained sub-agent template + unattended-mode rules.
**Success Criteria:**
- [ ] Common scaffold (working-directory line, "follow it exactly", unattended rule, "final
      message is the only thing returned", sequential fallback) lives in one place in
      `project-layout.md`.
- [ ] The three orchestrators cite it and retain only their mode-specific deltas.

#### PP-06: De-duplicate the `PROJECT=` rules between README and project-layout — Score: 9
**Score:** Security (0) + Drift (5) + Maintenance (4) = **9**
**Status:** COMPLETE (PP-06)
**Success Criteria:**
- [ ] The `PROJECT=` rule text exists in full in one file; the other links to it; the README
      registry table is unchanged.

#### PP-07: Add a dependency/security/licence deliverable to write-code-review — Score: 7
**Score:** Security (0) + Drift (3) + Maintenance (4) = **7**
**Status:** COMPLETE (PP-07)
**Success Criteria:**
- [ ] The review prompt names a dependency/security/licence deliverable with the
      "audit-if-available, never fabricate a CVE" caveat.

#### PP-08: Pin one HTML-generation method in write-handover — Score: 6
**Score:** Security (0) + Drift (4) + Maintenance (2) = **6**
**Status:** COMPLETE (PP-08)
**Success Criteria:**
- [ ] The prompt names one default `.html` generation path; alternatives labelled fallbacks; the
      styling-template reuse is unambiguous.

#### PP-09: Add "omit section as N/A — reason" + minimal-session flex to write-handover — Score: 6
**Score:** Security (0) + Drift (2) + Maintenance (4) = **6**
**Status:** COMPLETE (PP-09)
**Success Criteria:**
- [ ] The handover prompt permits `N/A — <reason>` for inapplicable sections without breaking the
      fixed shape.

#### PP-10: Add a launch-count self-check guard to the three orchestrators — Score: 10
**Score:** Security (0) + Drift (7, a real miss occurred) + Maintenance (3) = **10**
**Status:** COMPLETE (PP-10)
**Problem:** The "launch all agents in one turn" rule is fragile — a real run forgot the 3rd
(sequential) agent and had to relaunch it.
**Success Criteria:**
- [ ] Each orchestrator's fan-out step contains an explicit "N targets == N agents launched"
      confirmation, with the coupled/sequential agent included in the count.

#### PP-11: Add a minimal `docs/project-contract.md` example to project-layout — Score: 6
**Score:** Security (0) + Drift (2) + Maintenance (4) = **6**
**Status:** COMPLETE (PP-11)
**Success Criteria:**
- [ ] `project-layout.md` includes a copy-pasteable `project-contract.md` skeleton with a `Gates`
      section.

#### PP-12: Add a lifecycle diagram to README — Score: 5
**Score:** Security (0) + Drift (2) + Maintenance (3) = **5**
**Status:** COMPLETE (PP-12)
**Problem:** No "which prompt when?" ordering aid beyond the table. (The general-purpose
analysis-prompt index entry was already added in PP-01.)
**Success Criteria:**
- [ ] README shows the lifecycle ordering (resume -> derive -> loop -> implementation-log ->
      code-review -> handover -> close, with the three orchestration fan-outs noted).
