---
version: 1
created: 2026-12-21T18:55Z
updated: 2026-12-22T05:32Z
project: portfolio-prompts
type: implementation-plan
item: LIB-MAINT-01
status: implemented
approved: "2026-12-21"
approved-by: project owner
merge-authority: owner
delivered: "2026-12-22"
delivered-by: Codex under owner authority
pull-request: https://github.com/NeoCognitus70/portfolio-prompts/pull/164
merge-commit: 58cbb3c42aa21ffc39d5d9df3a8b80ecc5ea6dcb
language: en-GB
---

# LIB-MAINT-01 v1 · Restore Kanban package validation after publication

**Goal.** Keep ordinary builds green after a release while detecting broken packages and invalid release candidates.

  - **Scope.** Change only non-release validation, its tests and maintainer guidance in this repository.
  - **Acceptance.** Both workflows pass on the reviewed PR and merged `main`. Logs distinguish a published version from a successful dry run. No staging or release occurs.

## Evidence gathered before planning

Read-only investigation and planning are exempt. The local baseline is `6e5a4c6`. On 21 December 2026 [PR #162](https://github.com/NeoCognitus70/portfolio-prompts/pull/162) advanced remote `main` to `c93331c` during review. Only the root README and registry changed. Handover v14 predates [PP-43](../backlog.md). No active Library worklist or matching repair plan was found.

  - [Main validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50686122816) and [tag staging](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50686223464) passed at `61b9fb1`. The [npm registry](https://registry.npmjs.org/portfolio-kanban-generator) records `1.2.1` published at 16:35:25 UTC on 21 December.
  - [#160](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50848716442), [#163](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50867282931), [#161](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50868287169) and [#162](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50874477262) then failed only at the staging dry run. All 62 tests, packing and both CLI checks passed each time. Package and workflow files were unchanged.
  - [npm 11.21.3](https://github.com/npm/cli/blob/v11.21.3/lib/commands/publish.js#L162-L193) checks duplicate versions before suppressing the write for [dry runs](https://docs.npmjs.com/cli/v11/commands/npm-stage/). The earlier exception covered #160 alone.

## Proposed design

After the mandatory tests, pack and CLI checks, use Node 20 to read the local manifest and fetch public metadata for `portfolio-kanban-generator` from the fixed npm registry URL. Require HTTP 200 within ten seconds, with no credentials, redirects or new dependencies.

  - **Published.** Require a valid stable version, matching package name and exact non-deprecated entry in `versions`. Match both name and version inside that entry. Report the version and reason in the job summary. Skip only the staging dry run.
  - **Unpublished.** If the exact key is absent from a valid, non-empty version map, run `npx --yes npm@11.21.3 stage publish --access public --dry-run`. Propagate failures.
  - **Uncertain.** Fail on lookup errors, malformed or inconsistent metadata, unsupported versions or ambiguous results. A registry outage can stop CI. Never infer publication from `latest` alone or suppress an npm error.

A version bump postpones recurrence. Removing every dry run loses candidate validation.

## Steps

1. Recheck [approval](../../project-layout.md#implementation-approval), the [index](_index.md) and concurrent changes. Start from verified current main, preserving the proposal. Commit the approved plan and index first.
2. Add failing cases in `tools/kanban/test/staging-check.test.mjs` and `tools/tests/test_publish_kanban_workflow.py`. Add `tools/kanban/ci/staging-check.mjs` using built-in Node APIs.
3. In [publish-kanban.yml](../../.github/workflows/publish-kanban.yml), use the helper only outside `kanban-v*` release refs. Emit a fixed decision through `GITHUB_OUTPUT`. Only `published` may skip the dry run. Preserve triggers, permissions, `actions/checkout@v7`, `actions/setup-node@v4`, tag matching, token scope, staging and owner 2FA.
4. Update [maintainer guidance](../../tools/kanban/README.md#publishing-maintainers). Leave the package version, generator, consumers and release process unchanged. Stop for fresh approval if scope changes.

## Verification

  - Show that the current unconditional dry run fails the published-version control. Cover published, unpublished, stale `latest`, malformed, timeout and registry error cases using fixtures. Require an injected dry-run error to return non-zero, then restore and repeat. Check tag routing without pushing a tag.
  - Run `node --test` and `npm pack --dry-run` in `tools/kanban`. Verify both packed binaries on clean and drifted boards. Confirm CI files and tests stay out of the tarball. Exercise the real dry run with an unused stable version in a disposable copy without credentials.
  - In the workspace and a standalone `portfolio-prompts` clone use Python 3.13, PyYAML 6.0.3 and Markdown 3.10.3. Run `python tools/render-registry.py --check`, `python tools/check-library.py` and `python -m unittest discover -s tools/tests`. Confirm Node tests ran and workspace sibling and handover checks passed. Repeat on merged main.

## Delivery

Use `codex/lib-maint-01-kanban-validation` and one draft PR. Record checks, skips, run links and merged SHA in the plan and index. Update the backlog and handover as applicable. Each merge needs separate owner approval. Portfolio registration stays on hold pending verified repair and a separate decision.

## Rollback

Withdraw the draft or seek approval to revert the repair only. Repeat the gates, retain evidence and keep registration blocked if the duplicate failure returns.

## Decisions put to the owner

  - **When may CI skip the staging dry run?** Recommend only a confirmed exact published version.
  - **What if the registry cannot confirm status?** Recommend failing the job.
  - **What does approval cover?** Recommend implementation, verification and one draft PR only. Exclude merges, tags, publishing and portfolio registration.

## Owner authorisation

> The project owner approved LIB-MAINT-01 v1 on 21 December 2026 with all
> three recommendations. Skip only a confirmed published version, fail on
> uncertainty and limit delivery to implementation, verification and one
> draft PR. The owner retains each merge, tag and release decision.
> Portfolio registration remains on hold.

## Outcome

### 21 December 2026 · Implementation checks

Approval commit `ac6169f` preceded implementation on `c93331c`.

  - The workflow regression failed on the unconditional dry run. All
    three workflow tests and six registry tests then passed, including
    a malformed tag that initially passed through type coercion.
  - The live registry check identified `1.2.1` as published. In a disposable
    copy `1.2.2` was absent. The pinned staging dry run exited zero without
    credentials. Injected exits 23 and 0 reached the shell unchanged.
  - Node 24.22.3 on Windows passed 67 tests. One symlink test skipped
    with `EPERM` and requires Linux CI. The packed archive contained eight
    files, excluding CI and tests. Both CLI names returned 0 for the clean
    board and 1 for drift with the expected messages.
  - Release steps, token scope and permissions were unchanged. No tag,
    staging or publication was requested. Record hosted and merged results
    before marking delivery complete.

### 21 December 2026 · Draft review

[PR #164](https://github.com/NeoCognitus70/portfolio-prompts/pull/164) submitted the change at `06d2725` for review.

  - Rendering, integrity and 54 Python tests passed in both the workspace
    and a standalone clone. Python 3.13.18 used PyYAML 6.0.3 and Markdown
    3.10.3. Only the workspace checked siblings and paired handovers.
  - [Hosted integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50877096689)
    and [package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50877096718)
    passed. Linux with Node 20.20.2 passed 68 tests with no skips, including
    the symlink case. Packing and both CLI checks passed. Each binary returned
    0 on the clean fixture and 1 on drift.
  - The lookup confirmed `portfolio-kanban-generator@1.2.1` was published.
    The staging dry run skipped for that reason. The tag-only checks and
    release step did not run. No package was staged or released.
  - Delivery remains in progress pending a separate owner merge decision
    and verification of both workflows on the integrated revision. Portfolio
    registration stays on hold.

### 22 December 2026 · Verified delivery

[PR #164](https://github.com/NeoCognitus70/portfolio-prompts/pull/164) merged at 05:11:38 UTC into
[main `58cbb3c`](https://github.com/NeoCognitus70/portfolio-prompts/commit/58cbb3c42aa21ffc39d5d9df3a8b80ecc5ea6dcb). Both
[final PR integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50877336593) and
[package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50877336711) passed at `efc18e3`.

  - **Scope.** All seven reviewed files matched the merge. The only extra
    change from the reviewed head was the backlog from [#165](https://github.com/NeoCognitus70/portfolio-prompts/pull/165),
    already present on the first parent `bfb86fb`. Release routing, tag checks,
    credentials, permissions and mandatory package checks were unchanged.
  - **Main.** [Integrity](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50978685216) and
    [package validation](https://github.com/NeoCognitus70/portfolio-prompts/actions/runs/50978685234) passed. On Linux,
    Node 20.20.2 passed all 68 tests, including the symlink case. Packing
    passed and both CLI names returned 0 on a clean board and 1 on drift.
    The lookup confirmed `1.2.1` was already published, so the staging dry
    run skipped. Neither tag-only step ran. Nothing was staged or released.
  - **Local repeat.** Python 3.13.18 with the pinned dependencies passed
    rendering, integrity and 54 tests in each checkout. The workspace ran
    sibling and handover checks. The standalone clone and hosted integrity
    run skipped those checks. Windows passed 67 Node tests with the symlink
    test skipped for `EPERM`. The package contained the eight expected files.
  - **Candidate control.** In a disposable copy, the registry lookup found
    no `1.2.2`. The credential-free npm 11.21.3 dry run exited 0. The shell
    propagated an injected exit 23 and returned 0 after restoration.
  - **Decision.** The repair meets the acceptance criteria. Portfolio
    registration stays on hold pending a separate owner decision.
