---
name: analyze-repo
description: "Produce a deep, evidence-based, pedagogical technical report on ANY repository (by URL or local path) — purpose, architecture, data flow, SOLID, an ISTQB-aligned test-strategy review, and a dependency/security/licence pass. The zero-config pilot: takes NO project and is not registry-bound. Use to understand, evaluate, audit, or decide whether to adopt an unfamiliar/external codebase. For an onboarded portfolio project reviewed against its own backlog, use write-code-review instead."
---

Analyse an arbitrary repository and produce a standalone technical report. This is the **zero-config**
skill — no `PROJECT`, no registry, no contract.

Read and follow the [canonical prompt](../../github-repo-analysis-prompt.md), following the body
below its introduction divider after the closing YAML delimiter.

- Supply the **repository** the user named (a Git URL or a local path). If none was given, ask for it.
- Optional **depth**: `summary` | `standard` | `deep-dive` (default `standard`).
- Acquire the code before writing any finding; if you cannot access it, stop and say so. Write the
  report to `github-repo-analysis/REPO_ANALYSIS_<repo-name>_<YYYYMMDD>.md` (folder at the portfolio root, created if missing) unless the user asks for a chat report.
