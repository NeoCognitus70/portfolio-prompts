---
version: 1
created: 2026-12-08T20:34Z
updated: 2026-12-08T20:38Z
project: portfolio-prompts
type: implementation-plan
item: LOAN-DOCS
status: in-progress
approved: "2026-12-08"
approved-by: project owner
merge-authority: owner
delivered: in-progress
language: en-GB
---

# Resolve the Loan decision register under lowercase docs

## Scope and evidence

At `032e2e2`, the Loan row in the [registry](../../registry.yml) overrides the
decision register with an uppercase path. Its default plans and logs already
use lowercase. The project is consolidating documentation under `docs/`.
A second path override for plans would become obsolete after that move.

## Design and order

1. Commit this local approval record and its index before editing the registry.
2. Change only the Loan decision path to `docs/decision-register.md`. Preserve
   the rest of the row. Regenerate the README table using
   `python tools/render-registry.py` and maintain the guide stamp.
3. Submit a draft. Hold integration until the project change has merged and
   its main checks and published links are verified. Pause dependent automation
   during any mismatch. No classification, package or plugin release is included.

## Verification and rollback

Use Python 3.13 and the pinned development requirements. Run the renderer with
`--check`, `python tools/check-library.py`, `python -m unittest discover -s tools/tests`
and whitespace checks. Compare workspace and standalone results. Match resolved
paths to tracked names exactly. Restoring the previous spelling in a disposable
fixture must fail and the repair must pass. Record exceptions for owner review.
Verify main CI and package validation after the separate owner merge decision.

Withdraw the draft or coordinate a reviewed reversal with the project.
Regenerate the table, preserve the records and repeat the checks before resuming.

## Owner authorisation

The project owner approved version 1 for this scope on 8 December 2026.
This local edition was recorded afterwards. The maintainer holds the original
decision. Request it if authority is unclear. Each merge requires a separate
owner decision. Present material changes in a linked revision for fresh approval.

## Outcome

### 8 December 2026

Local approval record `ce56001`.

The generated table and registry now agree on the lowercase decision path.
Hold this draft until the project move, main checks and deployed links are
verified. Default backlog, plan and log paths remain unchanged.

With Python 3.13.18 the renderer check and all 50 tests passed before and
after the change. The full workspace gate reported the same single unrelated
classification failure both times. The owner permits a one-change exception
only if that remains the sole failure and standalone checks and CI pass.
Recheck those conditions and the integrated paths before delivery.
