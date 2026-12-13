---
version: 1
created: 2026-12-08T20:34Z
updated: 2026-12-13T14:06Z
project: portfolio-prompts
type: implementation-plan
item: LOAN-DOCS
status: implemented
approved: "2026-12-08"
approved-by: project owner
merge-authority: owner
delivered: "2026-12-09"
delivered-by: project owner
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/149
merge-commit: 2294acc901846389b492bde0423f7d022a4d0c30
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

### 9 December 2026

The owner merged [Loan 22](https://github.com/GBrooks1970/loan-origination-parity/pull/22)
at 14:04:05 UTC (`31e41f7`) and [registry 149](https://github.com/NeoCognitus70/portfolio-prompts/pull/149)
at 14:15:52 UTC (`2294acc`). The merges followed the planned order.
I checked the deployed links after the second merge. There is no recorded
pre-integration link check here. Both returned HTTP 200.

The [published report](https://gbrooks1970.github.io/loan-origination-parity/)
identified the Loan merge, passing parity and all four reports.
[Linux CI](https://github.com/GBrooks1970/loan-origination-parity/actions/runs/48319399719)
passed all eight jobs. The updated Windows checkout and Git both contain only
lowercase `docs/`. All five resolved paths match. The former uppercase lookup
fails exact matching. Historical files, specification and contract match the
original blobs. Dependent work can resume with the corrected registry.

[Integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/48321730969)
and [package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/48321731060)
passed. The tag check and publication were skipped as expected. The renderer
and 50 tests passed in both checkouts. Standalone integrity passed. Workspace
integrity still fails solely on the pre-existing unclassified checkout.
The one-change exception applies only to this correction. No general waiver,
release, installed copy update or classification change was made.

### 13 December 2026 · Workspace reassessment

  - [PR #151](https://github.com/NeoCognitus70/portfolio-prompts/pull/151) classified Swag Labs as a resting support repository. Main `1141b92` passed [library integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/49117458964) and [package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/49117458982).
  - The full workspace check passed on main and on the [Loan delivery review](https://github.com/NeoCognitus70/portfolio-prompts/pull/150) merge preview `9035d57`. Both revisions passed the registry renderer and all 50 Python tests. The preview also passed whitespace checks.
  - The backlog, plans, logs, plan template and decision register all resolve under lowercase `docs/`. The classification finding is closed. The earlier exception covered only the original path correction.
