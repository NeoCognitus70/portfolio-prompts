---
version: 1
created: 2026-12-23T19:23Z
updated: 2026-12-23T19:49Z
project: portfolio-prompts
type: implementation-plan
item: AUTH-MAINT-01
status: implemented
approved: "2026-12-23"
approved-by: project owner
merge-authority: owner
delivered: "2026-12-23"
delivered-by: Codex under owner authority
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/171
merge-commit: 982d28f068374993ab79b62f8e73303d70b377ad
language: en-GB
---

# AUTH-MAINT-01 v1 · Align Auth verification in the registry

This is the Library scope of the approved Auth maintenance plan.
The [Auth contract](https://github.com/GBrooks1970/auth-separation/blob/aff8ae0c73344bc39bd6fee2254a222a4b182e16/docs/project-contract.md#gates)
requires four separate checks. At `c74535b`, the registry and its generated
README row list three. Preserve the contract as the first source of checks.

## Steps and limits

  - **D1.** Use [Auth #30](https://github.com/GBrooks1970/auth-separation/pull/30)
    as the sole YamlDotNet repair. Require the main revision, CI and a manual
    dependency audit before changing the registry. Keep NSwag's separate
    bundled copy as the existing AS-12 follow-up.
  - **D2.** Align the Auth README and plan template in Auth first. Here append
    `npm run audit:deps` to the three existing `auth-separation` commands in
    `registry.yml` and run `python tools/render-registry.py`. Update the README
    stamp. Preserve the other 18 rows, Auth status, tooling and CI.
  - **D3.** Add a standalone assertion for the four ordered commands in
    `tools/tests/test_registry_semantics.py`. Compare the registry, rendered
    row and Auth guidance with the contract. A generated table alone could
    reproduce an omission in its source.

## Verification and delivery

Use Python 3.13 with the pinned requirements in the workspace and a standalone
clone. Run the following checks on the proposed and merged revisions.

```sh
python tools/render-registry.py --check
python tools/check-library.py
python -m unittest discover -s tools/tests
```

In a disposable copy remove the fourth command, confirm the assertion
fails for the omission and restore it to pass. Auth separately checks that
the old dependency fails its audit and the patched version passes.

Commit approval and the index first on `codex/auth-maint-01`. Open a draft
after the Auth draft. Verify hosted checks and record the results. Each
merge needs owner approval. Stop on failure or material changes. Withdraw
the draft or seek a reviewed revert limited to the Library changes, retaining
the Auth repair.

## Owner authorisation

> The project owner approved AUTH-MAINT-01 v1 on 23 December 2026 with D1,
> D2 and D3, including both verification controls and scoped draft PRs.
> The owner retains every merge decision.

> On 23 December 2026 the project owner authorised Auth #31 first and
> Library #171 only after successful verification of the Auth merge.
> Each delivery record requires a separate merge decision.

## Outcome

### 23 December 2026 · Review in progress

  - Approval commit `0309dc9` preceded the changes in this repository.
  - [Auth #30](https://github.com/GBrooks1970/auth-separation/pull/30) merged
    at `aff8ae0`. [Main CI](https://github.com/GBrooks1970/auth-separation/actions/runs/51417751509)
    and the [manual dependency audit](https://github.com/GBrooks1970/auth-separation/actions/runs/51417815238)
    passed on that revision.
  - The new test failed on the three-command registry and passed with
    `npm run audit:deps` fourth. In a disposable clone, removing just that
    command caused both the assertion and the README check to exit 1.
    Restoring it returned both checks to exit 0.
  - At review, both merge decisions and post-merge checks were pending.

### Verified delivery on 23 December 2026

  - **Prerequisite.** [Auth #31](https://github.com/GBrooks1970/auth-separation/pull/31)
    merged at 19:43:42 UTC as [`f2936aa`](https://github.com/GBrooks1970/auth-separation/commit/f2936aa68235c079e6181f66d0eb1f1c9d109c91).
    [Main CI](https://github.com/GBrooks1970/auth-separation/actions/runs/51422117120)
    passed 112 .NET and 17 script tests. The [manual audit](https://github.com/GBrooks1970/auth-separation/actions/runs/51422220768)
    found zero npm vulnerabilities and seven clean .NET projects.
    The old YamlDotNet pin reproduced the failure in a disposable copy.
    The patched version passed again. Auth verification preceded the Library merge.
  - **[Library #171](https://github.com/NeoCognitus70/portfolio-prompts/pull/171)**
    merged at 19:45:45 UTC as [`982d28f`](https://github.com/NeoCognitus70/portfolio-prompts/commit/982d28f068374993ab79b62f8e73303d70b377ad).
    Its parents were `c74535b` and `be3a201`. The tree matched the reviewed
    head. [PR integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/51419744023)
    and [main integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/51422528953)
    passed.
  - **Library checks.** With Python 3.13.18, PyYAML 6.0.3 and Markdown 3.10.3,
    registry rendering, integrity and all 55 Python tests passed in both the
    workspace and standalone clone. The workspace checked sibling repositories
    and handover pairs. The standalone and hosted runs skipped those checks.
    Removing the audit command in a disposable clone made the regression
    test and README check exit 1. Restoring it returned both to exit 0.
  - **Package validation.** Windows passed 67 generator tests and skipped
    the symlink test with `EPERM`. [Linux validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/51422529039)
    passed all 68, packed eight files and confirmed that both CLI names
    detected a deliberately changed board. The published version `1.2.1`
    correctly skipped the staging dry run. Neither tag-only step ran.
    Nothing was staged or released.
  - **Acceptance.** The [contract](https://github.com/GBrooks1970/auth-separation/blob/f2936aa68235c079e6181f66d0eb1f1c9d109c91/docs/project-contract.md#gates),
    [Auth README](https://github.com/GBrooks1970/auth-separation/blob/f2936aa68235c079e6181f66d0eb1f1c9d109c91/README.md#verification),
    [plan template](https://github.com/GBrooks1970/auth-separation/blob/f2936aa68235c079e6181f66d0eb1f1c9d109c91/docs/templates/implementation-plan.template.md#verification),
    [registry](https://github.com/NeoCognitus70/portfolio-prompts/blob/982d28f068374993ab79b62f8e73303d70b377ad/registry.yml)
    and [generated table](https://github.com/NeoCognitus70/portfolio-prompts/blob/982d28f068374993ab79b62f8e73303d70b377ad/README.md)
    agree on all four checks in order. The other 18 project rows and all
    remaining registry data are unchanged. AUTH-MAINT-01 v1 is delivered.
