---
version: 1
created: 2026-12-08T12:00Z
updated: 2026-12-08T12:00Z
project: portfolio-prompts
type: prompt
language: en-GB
---

# Write an implementation plan and stop for owner review

`Read and follow portfolio-prompts/write-implementation-plan.prompt.md using PROJECT=<folder> ITEM=<id>`

For an ad hoc portfolio task use `PROJECT=root TASK="<bounded request>"`.

---

Prepare one reviewable design. This invocation ends with the full proposal and an explicit stop.

## Identify the work

Resolve the library and portfolio roots through [project-layout.md](project-layout.md).
Require an explicit registered `PROJECT` or the literal `root` for support work. Require
`ITEM` or `TASK`. Resolve a named item against the authoritative backlog. If both inputs
are present, reconcile them. Ask and stop on missing, ambiguous or conflicting inputs.
Use a descriptive stable reference for an ad hoc task. Reject unsafe path components.

Resolve registry deviations before using defaults. For root work use the portfolio's
`docs/implementation-plans/`, `templates/implementation-plan.template.md` and
`project: test-automation-portfolio`. Otherwise read the local contract, applicable
specification, decision records, current handover, backlog and worklist. Inspect Git state,
relevant source and actual gates read-only. Record evidence, gaps and any concurrent changes.

## Save the proposal

Use the shared implementation-plan template and preserve any richer local requirements.
If the template is unavailable, request it. Use the [implementation approval rules](project-layout.md#implementation-approval)
and the template's metadata fields. Scale detail to the risk.

  - State the goal, exclusions, acceptance criteria and current behaviour.
  - Explain the proposed design, interfaces, alternatives, trade-offs and risks.
  - Order the work, naming files, dependencies, exact pins and applicable specification reviews.
  - Define verification, including a control that must fail, and rollback.
  - Identify repositories, branch and PR boundaries, who may merge and outstanding decisions.

Write only planning records. Create the planning directory and index if needed. Use
`YYYY-MM-DD_<item>-<slug>.md` and a linked row in the adjacent `_index.md`. Resolve
paths inside the intended repository. Preserve unrelated edits and existing index entries.
Check for an existing plan first. Present an identical current proposal again without
duplicating it. For a requested revision, retain the earlier file, increment the version,
use a unique `_vN.md` suffix, describe differences and link revisions. Supersede a prior
version only when the replacement is intended. Carry no approval into a changed design.
If already approved or delivered, report the existing evidence and stop unless revising.

Use actual UTC times and en-GB. On presentation set `status: proposed`,
`approved: in-progress`, `delivered: pending`. Check the saved YAML, index link, scope,
version and file diff. Report any write failure or partial state accurately.

## Present and stop

Give the path, item and version. Present the complete saved plan, including its questions
as indented bullets. Ask the owner to approve that exact version, revise it or decline.
**STOP.** End the invocation even if the initial request anticipated approval. Leave all
implementation, installation, testing, Git mutations and publication to subsequent authorised
work. A fresh session must verify the decision using the same implementation approval rules.
