---
version: 1
created: 2026-12-09T18:15Z
updated: 2026-12-13T14:20Z
project: portfolio-prompts
type: implementation-plan
item: LIFECYCLE-P7-B3
status: implemented
approved: "2026-12-10"
approved-by: project owner
merge-authority: owner
delivered: "2026-12-13"
delivered-by: Codex under owner authority
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/152
merge-commit: 1aaebc958f4a7594998004914be2b7ec779b10c8
local-edition-created: 2026-12-13T14:10Z
language: en-GB
---

# Resolve Sudoku's existing implementation plan index

## Scope and evidence

The [registry](../../registry.yml) at `32e309d` uses the default
`docs/implementation-plans/` for Sudoku. The project keeps its
[plan index](https://github.com/GBrooks1970/gb.automation.smoketests.sudoku.poc/blob/9aaecbc8d06389c89170aa37c8626603ca8f14dd/DOCS/.implementation-plans/_index.md)
in `DOCS/.implementation-plans/`. Its [decision register](https://github.com/GBrooks1970/gb.automation.smoketests.sudoku.poc/blob/9aaecbc8d06389c89170aa37c8626603ca8f14dd/decision-register.md)
defines the directory convention in DR-019 and the naming rules in DR-020.

  - The default lookup misses the tracked index at Sudoku main `9aaecbc`.
  - [PR #151](https://github.com/NeoCognitus70/portfolio-prompts/pull/151) resolved the workspace classification finding. [PR #150](https://github.com/NeoCognitus70/portfolio-prompts/pull/150) reconciled the Loan records. Library main passed the workspace check, all 50 Python tests and both hosted workflows.

## Owner authorisation

The project owner approved LIFECYCLE-P7-B3 v1 on 10 December 2026 and
authorised this library change on 13 December. This edition records
the approved scope by role. The maintainer holds the original decision.
The owner decides each merge separately.

## Implementation

1. Commit this edition and its [index entry](_index.md) on `codex/sudoku-plan-path` before editing the mapping.
2. Set `deviations.implementation_plans` to `DOCS/.implementation-plans/` for `gb.automation.smoketests.sudoku.poc` in `registry.yml`.
3. Regenerate the [README](../../README.md) with `python tools/render-registry.py` and refresh its version stamp. Limit registry edits to this one field. Project files, workflow adoption and plugin publication stay outside this review.

## Verification and delivery

  - Compare the resolved index against case-sensitive Git paths. In a disposable copy, remove the override and require the lookup to miss. Restore it and require the same lookup to succeed.
  - Compare all other registry fields and generated rows against main. Check links, stamps and whitespace with `git diff --check`.
  - Use the pinned [development requirements](../../requirements-dev.txt). In the full workspace and a standalone clone run `python tools/render-registry.py --check`, `python tools/check-library.py` and `python -m unittest discover -s tools/tests`. Require the sibling checks in the workspace.
  - Open a dedicated draft and inspect CI. After a separately authorised merge, verify the merged path, repeat the checks, and inspect main integrity and packaging before relying on the mapping. Record delivery through a reviewed follow-up.

## Rollback

Withdraw a failed draft. After integration, pause dependent registration,
propose a reviewed revert of the override and regenerated table, and repeat
the checks. Keep the existing Sudoku index and its history intact.

## Outcome

### 13 December 2026

  - The owner authorised the merge after [PR integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/49120089490) passed. [PR #152](https://github.com/NeoCognitus70/portfolio-prompts/pull/152) merged at 14:17:17 UTC as `1aaebc9`. Its tree matches the reviewed commit `bed889d`. Approval record `9fb71d0` preceded the mapping change.
  - The dates above distinguish the original Batch 3 design and approval from this library edition. The owner confirmed the library scope on 13 December.
  - [Main integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/49120458287) passed. [Package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/49120458259) passed 60 generator tests and the npm packaging dry run. The two tag-only steps were skipped on main.
  - The full workspace and a standalone clone at `1aaebc9` passed the renderer, library integrity, all 50 Python tests and whitespace checks. The workspace covered sibling classification and handover pairs. Standalone and hosted runs skipped those two checks.
  - The [registry](../../registry.yml) resolves the [tracked index at Sudoku main `de4a75a`](https://github.com/GBrooks1970/gb.automation.smoketests.sudoku.poc/blob/de4a75a1157f9103241b900ef692247f446d2789/DOCS/.implementation-plans/_index.md) as `DOCS/.implementation-plans/_index.md`. Removing the override in a disposable copy made the default lookup miss. Restoring it found the same Git blob. Only the Sudoku plan path and its generated row changed in the registry and table.
  - The library mapping is delivered. Sudoku workflow adoption has a separate audit prerequisite. Check the next scheduled event and its three results before proceeding.
