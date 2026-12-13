---
version: 1
created: 2026-12-13T14:10Z
updated: 2026-12-13T14:11Z
project: portfolio-prompts
type: implementation-plan
item: LIFECYCLE-P7-B3
status: in-progress
approved: "2026-12-13"
approved-by: project owner
merge-authority: owner
delivered: in-progress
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
