---
version: 1
created: 2026-12-23T19:23Z
updated: 2026-12-23T19:26Z
project: portfolio-prompts
type: implementation-plan
item: AUTH-MAINT-01
status: in-progress
approved: "2026-12-23"
approved-by: project owner
merge-authority: owner
delivered: in-progress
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
  - Owner merge approval and verification on the integrated revision remain pending.
