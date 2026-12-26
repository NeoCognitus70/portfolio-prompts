---
version: 1
created: 2026-12-26T20:13Z
updated: 2026-12-26T21:03Z
project: portfolio-prompts
type: implementation-plan
item: PP-44
status: implemented
approved: "2026-12-26"
approved-by: Gary Brooks
merge-authority: owner
delivered: "2026-12-26"
delivered-by: Claude Code under owner authority
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/177
merge-commit: 349040448c6cfaf4cf332061cbdf6508e3a5a24f
language: en-GB
---

# PP-44 v1 · Make the Kanban generator report backlog items it cannot read

**Goal.** A `risk-block` board can no longer pass its CI check while an item is missing or its status is misread. This serves the generator's own rule that an adapter must fail loudly on a backlog it cannot parse.

  - **In scope.** The `risk-block` adapter, its tests and guide, release 1.4.0, and the version pin in the seven projects that use the format.
  - **Excluded.** The `auth-table` and `status-table` adapters, the board's appearance, and any change to a project's backlog content.
  - **Known exclusions, left as they are.** ParaBank's 12 finished `###` work items, and Credit Dashboard's six finished maintenance items, which its backlog places outside the board. Neither group is reported by this change.
  - **Acceptance.** Each faulty case below fails the generator and is named with its line number. The seven current boards still pass, byte for byte. Each of the seven projects runs 1.4.0 in CI.

## Evidence gathered before planning

Run on 2026-12-26 with generator 1.3.0 from `main` at `b6899a4` and each project's backlog from GitHub `main`. Everything ran in a temporary folder. No repository changed.

| Finding | Consequence for the plan |
|---|---|
| An item with no `Risk` word, with `·` for `:`, with no `Score:`, or under `###` makes no card and no error. | Report headings that look like items but make no card. |
| `COMPLETE (TB-08A); BLOCKED (TB-08B)` and `NOT COMPLETE` both show as Done. `PAUSED` shows as Backlog. | Report conflicting, negated and unknown statuses. |
| 13 resolved items (Auth 10, Bitfinex 3) use both `COMPLETE` and `RESOLVED` in one status line. | Two words conflict only if they lead to different columns. The backlog entry's wording, "two different statuses", would fail these good items. |
| ParaBank has seven resolved items whose status is `RESOLVED`. | Accept `RESOLVED` as Done inside `Resolved Risks`. |
| ParaBank has seven prose `####` headings. All sit outside the priority and resolved sections, with no score or status. | Treat position as the test for prose. They stay silent. |
| A trial of the proposed rule reported nothing on the seven current backlogs. | No backlog has to change before the upgrade. |
| The same trial on the backlogs of 2026-12-23 reported Energy's Toxiproxy item, Loan's Risk #4, five TradeBlotter items and its two-status Risk #8. | The rule catches every case that raised PP-44. |

## Proposed design

**Today.** `riskBlock` ignores a heading it does not recognise. `--check` reads the backlog the same way, so the board and the check agree on the same omission.

**Change.** `riskBlock` collects every problem, then throws one error that lists them all, as `statusTable` already does. The command then prints `kanban: FAILED` and exits 1, both when checking and when writing a board.

**Missing items**

  - A priority or resolved section runs from its heading to the next heading of level 1 to 3.
  - Inside one, every `####` heading must make a card.
  - Elsewhere, a `####` heading that makes no card is reported if it carries `Score:` or has a `**Status:**` line.
  - A `###` heading, or one of level 5 or 6, is reported if it ends in `Score: <n>` or `Score: n/a`.

**Statuses**

  - Known words are `COMPLETE`, `IN PROGRESS`, `READY TO START`, `READY START`, `BLOCKED` and `RECORDED`, plus `RESOLVED` inside `Resolved Risks`.
  - A status is reported if its words lead to different columns, if it contains no known word, if it negates one (`NOT COMPLETE`, `NOT YET READY TO START`, `INCOMPLETE`), or if the item has more than one status line.
  - `RESOLVED` outside `Resolved Risks` is reported. An existing test already calls this a bookkeeping error, but expects a silent Backlog card. That test changes to expect the report.
  - An item with no status line keeps its documented meaning: Done in a resolved section, otherwise Backlog.

**Interfaces.** No new option, dependency or board change. A backlog that passes gives the same board bytes as before. The release is 1.4.0 because every project pins an exact version, so nobody gets the stricter check without choosing it.

**Alternatives**

  - **Test for `Score:` only.** Simpler, but it misses the unscored Loan and Energy items.
  - **Warn without failing.** Nobody reads a warning in a passing CI job.
  - **Require a declared total, as Sudoku has.** Strongest, but every backlog would need a count kept by hand.

**Risks**

  - **A prose heading inside a priority section will fail.** None exists today. The message says how to fix it: use the item heading form, or move the prose outside the section.
  - **A status note may mention a second known word,** such as "COMPLETE, was BLOCKED". It fails and needs rewording. No current backlog does this.
  - **An unscored `###` item is still not reported.** This is the known ParaBank exclusion.

## Steps

1. On approval, record the decision in this plan and the index, and commit them before any code.
2. Add failing tests to `tools/kanban/test/adapters.test.mjs`, one per case above, plus passing cases for prose headings, `COMPLETE` with `RESOLVED`, and an item with no status. Add a CLI test in `generator.test.mjs` that expects exit 1 and every problem named. Record that the fault tests fail on 1.3.0 code.
3. Change `riskBlock` in `tools/kanban/lib/adapters.mjs` and its header comment. Update the `RESOLVED` test.
4. Update `tools/kanban/README.md` with the rule and the messages. Set `tools/kanban/package.json` to 1.4.0.
5. Pack the release and run it with `--check` on all seven projects, and on the three 2026-12-23 backlogs. List any new failure. **Stop for a decision if a current board fails.**
6. Open the library PR. After the owner merges it, tag that commit `kanban-v1.4.0`. The workflow stages the version, and the owner approves it on npm with 2FA. Confirm npm shows 1.4.0 as `latest` and that its files match the tag.
7. Open one PR per project, moving the pin to 1.4.0:
   - `package.json` and its lockfile in `auth-separation` (from 1.3.0), and in `saleor-graphql-automation`, `parabank-bank-automation`, `bfx-ws-screenplay`, `loan-origination-parity` and `energy-supplier-portal-automation` (from 1.2.1).
   - `.github/workflows/ci.yml` in `tradeblotter-wpf-screenplay` (from 1.2.1).
   - Any comment or README in those projects that names the old version, including ParaBank's, which still says 1.2.0.
8. Update the versions in `registry.yml`, close PP-44 in `docs/backlog.md`, and append the Outcome here. This is a second library PR.

## Verification

  - **Must fail first.** Every fault test fails on 1.3.0 code and passes on the change.
  - **Must fail in use.** In each project, rename one item heading so it lacks `Risk` and regenerate the board. 1.4.0 must exit 1 and name the heading. Restore it and confirm a pass. Do this locally for all seven, and in CI on the TradeBlotter PR, where the fault was first found.
  - **Must stay the same.** The seven committed boards are unchanged after the upgrade.
  - **Library checks.** `node --test` and `npm pack --dry-run` in `tools/kanban`, `python tools/render-registry.py --check`, `python tools/check-library.py` and `python -m unittest discover -s tools/tests`.
  - **After each merge.** `main` CI passes in that repository.

## Delivery

  - **Library.** Branch `pp-44/report-unread-items` in `NeoCognitus70/portfolio-prompts`, one PR for the change and one for the close-out.
  - **Projects.** Branch `pp-44/kanban-1.4.0` and one PR in each of the seven.
  - **Merges.** The owner authorises each merge. The owner alone approves the npm release.
  - **Total.** Nine PRs and one npm release. The seven project PRs do not depend on each other.

## Rollback

  - **Before npm approval.** Reject the staged version and revert the library PR.
  - **After it.** Return a project's pin to its earlier version. Boards are identical, so nothing else changes. Fix a fault in the generator with 1.4.1, as a published version cannot be replaced.

## Decisions put to the owner

| Decision | Options | Recommended | Owner's answer |
|---|---|---|---|
| K1. How strict is the missing-item rule? | (a) Every `####` heading in a priority or resolved section must make a card; elsewhere only scored or status-bearing headings. (b) Only headings with a `Score:` | (a) | (a), 2026-12-26 |
| K2. When do the seven projects upgrade? | (a) All in this plan. (b) Each when next worked on, leaving the gap open there until then | (a) | (a), 2026-12-26 |

## Owner authorisation

Gary Brooks approved v1 on 2026-12-26, in reply to the question "Do you approve PP-44 plan v1 with K1 (a) and K2 (a), including committing it, pushing the branches and opening the nine PRs, or do you want to change something first?"

> Approve v1

Each merge and the npm release still need the owner's separate word.

## Outcome

Delivered on 2026-12-26. Generator 1.4.0 is on npm and checks the board in all seven `risk-block` projects.

  - **Library.** [PR #177](https://github.com/NeoCognitus70/portfolio-prompts/pull/177) merged as `3490404`. Tag `kanban-v1.4.0` staged the release in run 52005136643, and the owner approved it. The published files match the tag.
  - **Projects.** Seven PRs merged on the owner's word, "Merge all seven". Each `main` run passed and printed `kanban: in sync`. The [PP-44 record](../backlog.md) lists every PR, commit and run.
  - **Tests.** The 19 fault tests failed on 1.3.0 code and pass on the change. All 108 generator tests passed in CI.
  - **Fault in use.** A broken heading failed by name in all seven projects locally, and in TradeBlotter CI run 52006435379. 1.2.1 had accepted that same backlog and board. No board changed.

Differences from the plan:

  - **Two existing tests changed, not one.** A second test, in `status-table.test.mjs`, expected a heading with no `Score:` to be skipped in silence.
  - **Pin tests.** Bitfinex and Saleor each assert the pinned version in a unit test, which now expects 1.4.0.
  - **One line of a backlog changed.** TradeBlotter's backlog holds the regenerate command, so its version was updated. No backlog item changed.
  - **ParaBank's README** already named 1.2.1, not 1.2.0 as step 7 said.
  - **Dated records** that name an older version were left as written.
