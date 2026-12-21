---
version: 1
created: 2026-12-21T15:45Z
updated: 2026-12-21T16:49Z
local-edition-created: 2026-12-21T15:57Z
project: portfolio-prompts
type: implementation-plan
item: LIFECYCLE-P7-B4
status: implemented
approved: "2026-12-21"
approved-by: project owner
merge-authority: owner
delivered: "2026-12-21"
delivered-by: Codex under owner authority
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/160
merge-commit: ae693ffc6daea9ce4394aeeddcad25cddb12c8e4
language: en-GB
---

# Prompt library workflow and backlog resolution · LIFECYCLE-P7-B4 v1

**Goal.** An engineer or agent using this checkout alone can find the
current decision, seek approval and verify delivery. This local edition
records the approved design for this project. The owner retains the original
decision privately.

## Evidence gathered before planning

Read-only inspection and planning are routine exemptions. Main at
`61b9fb1` was the reference for this review. The library has an existing
plan index but no direct link to it in the workflow. The self-entry in
`registry.yml` repeats the repository name when resolved from the project
root. The older template uses an obsolete incomplete state.

## Proposed design

In `registry.yml` remove the self-entry's redundant backlog deviation.
Use the inherited `docs/backlog.md` path. Preserve the other 18 rows and
the library's exclusion from automatic fan-outs. A checker-only exception
would leave other clients unable to resolve the file.

Add a regression to `tools/tests/test_registry_semantics.py` and regenerate
the registry table in `README.md` with `python tools/render-registry.py`.
Extend the existing workflow outside the generated section. Refresh
`docs/templates/implementation-plan.template.md` with separate approval
and delivery states, linked revisions and outcome evidence.

## Steps

1. Check the current decision, local contract, [backlog](../backlog.md)
   and open work. Commit this scoped decision and [index](_index.md)
   before editing guidance.
2. Apply the project-specific changes above. Keep one workflow section.
   Preserve earlier rows and decisions. Use project-relative paths with
   exact case and no dependency on an adjacent repository.
3. Verify the final tree and open a scoped draft. Repeat acceptance on
   the integrated revision before recording delivery in this plan and index.

## Verification

Use Python 3.13 with `requirements-dev.txt` and Node available. In the
workspace and a standalone checkout run the registry renderer with
`--check`, `python tools/check-library.py` and
`python -m unittest discover -s tools/tests`. Require the workspace
sibling checks and Node tests. Restore the old override in a disposable
copy and require the regression to fail. Check normal main package
validation without tagging or publishing a release.

In disposable copies check every new local link, case and heading.
Remove the workflow heading and break the index link separately.
Both checks must fail, then pass after restoration. Exercise a proposal,
approval, a replacement and a broken reverse link. Simulate missing,
withdrawn and superseded authority at start, resume, each iteration and
delegation. Require all 12 holds and the four approved controls. Record
which results were simulated.

## Delivery and rollback

Use `codex/lifecycle-p7-b4`. The owner decides each merge and any
material scope change. Withdraw the draft if verification fails. After
integration preserve the evidence, propose a reviewed correction or revert,
repeat the affected checks and hold dependent registration until recovery.

## Decisions put to the owner

  - **Scope.** Adopt the local workflow without changing project status.
  - **Design.** Use the shared mapping and a regression test. Hold delivery
    if a supported reader requires a different interface.
  - **Publication.** Submit a project-only draft with role-based approval.
    Keep original decision wording private.

## Owner authorisation

> The project owner approved LIFECYCLE-P7-B4 v1 on 21 December 2026,
> including the design above, verification and draft publication.
> The owner retains each merge decision.

## Outcome

### Local checks on 21 December 2026

Approval record `f9a05c9` preceded the changes in `3274cc6`. Verification
used Python 3.13.18, PyYAML 6.0.3, Markdown 3.10.3 and Node 24.22.3.

  - The regression failed on the old path, passed on the inherited path
    and rejected a deliberately restored override. All other registry
    fields and the remaining 18 project rows were unchanged.
  - Renderer, library integrity and all 51 Python tests passed in the
    workspace and a standalone clone named `portfolio-prompts`. The
    workspace included sibling and handover checks. The standalone copy
    skipped both. An initial differently named clone failed the existing
    plugin name check. No plugin setting changed.
  - A standalone export passed 16 local links and anchors in the workflow
    and planning records. Heading, path and reciprocal-link controls failed
    as expected and recovered. Authority simulations recorded 12 holds
    and four permitted controls.

### Integrated on 21 December 2026

The project owner authorised [#160](https://github.com/NeoCognitus70/portfolio-prompts/pull/160) separately. It merged at 16:40:35 UTC.
[Main `ae693ff`](https://github.com/NeoCognitus70/portfolio-prompts/commit/ae693ffc6daea9ce4394aeeddcad25cddb12c8e4) has the same tree as the reviewed
`b00140c`. Only the project owner can authorise another merge.

  - [Main integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50848716662) passed. The renderer
    reported an up-to-date table. Integrity and all 51 tests passed in both
    the workspace (30.910 s for the tests) and a standalone clone (30.874 s).
    Only the workspace ran sibling classification and paired handover checks.
  - [Package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50848716442) **failed** on
    Node 20.20.2. All 62 generator tests, the pack dry run and packaged CLI
    smoke test passed. The staging dry run rejected the already published
    version `1.2.1`. A registry lookup confirmed that version. The package
    and workflow are unchanged from `61b9fb1`. The tag-only steps skipped.
    Nothing was staged or published.
  - **Exception.** On 21 December 2026 the project owner accepted this
    dry-run failure for #160 alone. The failed run remains visible. Every
    later run requires normal validation. Any CI repair, release or further
    exception needs a separate decision.
  - The merged export passed 16 local link and anchor checks. Broken
    headings, index paths and reciprocal revision links failed as expected
    and passed after restoration. Simulated authority checks held 12 cases
    and permitted four. No production agent was exercised.
