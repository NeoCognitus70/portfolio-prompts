---
version: 103
created: 2026-06-11T19:09Z
updated: 2026-12-23T19:25Z
project: portfolio-prompts
type: guide
language: en-GB
---

# Portfolio Prompts

Reusable session prompts for the **test-automation-portfolio** projects.

This folder lives at the portfolio root, **outside** the individual project repos, and is tracked
as its **own git repository** (`portfolio-prompts`) — the prompt library has history without
polluting any project's history.

## Start here

See the [portfolio lifecycle guide](https://github.com/GBrooks1970/test-automation-portfolio/blob/main/portfolio-docs/PORTFOLIO_LIFECYCLE.md)
and the local [implementation approval rules](project-layout.md#implementation-approval).

As a human reader, start with the [prompt lifecycle and table](#prompts), choose the workflow that
matches your job, then use its example under [Invocation](#invocation); if you installed the plugin,
use the [skills entry points](#use-as-plugin-skills-claude-code-and-codex) instead. The machine and maintainer
contract is separate: [project-layout.md](project-layout.md) defines paths, gates, worklists, and
working norms, while [`registry.yml`](registry.yml) is the source tooling loads — you do not need to
absorb either before choosing and running a prompt.

## The `PROJECT` parameter

Every project-bound lifecycle prompt is invoked against **one registered project**, named as
`PROJECT=<folder name>` from the [registry below](#project-registry) (state it in the first line you
paste, e.g. `PROJECT=calculator-screenplay-bdd`). `onboard-project` is the setup exception: its
`PROJECT` names an existing local folder that is not registered yet. The full rule — including
portfolio-scoped prompts that need no `PROJECT=` — and all paths, globs, and conventions are
defined once in [project-layout.md](project-layout.md). If no `PROJECT` is given where one is
required, the agent must ask, never guess.

## Project registry

<!-- REGISTRY:START (generated from registry.yml by tools/render-registry.py — do not edit between the markers) -->
| `PROJECT` | GitHub | Status | Presentation | Notes |
|---|---|---|---|---|
| `magento-checkout-automation` | GBrooks1970/magento-checkout-automation | Maintenance accepted 2026-12-26 (MAG-MAINT-09) | Showcase | Maintenance accepted 2026-12-26. MAG-MAINT-09 (PR #80, 2ae5644, 2026-12-26; exact-head main e2e run 51967316180 green incl. Dockerised Magento 2.4.8 Chromium E2E 12/12 and deploy-pages, live Serenity Reports HTTP 200) closed all five candidates (MAG-MAINT-03, 04, 06, 07, 08) and all nine Antigravity_Gemini_4_v1 findings, aligned Serenity/JS 3.50.0, Playwright 1.66.1, Cucumber 13.3.0 and Node 24 (.nvmrc) (0/0 audit), added weekly dependency-audit.yml, digest-pinned all six Compose services and Dockerfiles, and expanded unit/negative-control checks to 57 tests. Backlog v21 records zero authorised items and zero unauthorised candidates; WebKit remains exploratory under Item #15. Latest handover is v27 in session-notes/. Gates: `npm run verify`. |
| `hand-baked-screenplay-pattern` | NeoCognitus70/hand-baked-screenplay-pattern | Resting | Showcase | Provider-switching Phases 0-1 completed 2026-08-17 as HBSP-28..33. The dependency-free v0.3.0 release supplies the compatibility baseline, portable Question/ability seams, extensible event envelope, conformance kit, and immutable ESM/CommonJS distribution. HBSP-36 (PR #63, 32cf241, 2026-12-26; exact-head main CI run 51967257255 incl. Stryker mutation and Pages run 51967257181 green, live sample report HTTP 200) hardened core runtime/reporting, excluded sample/map files from the packed tarball (181 files), expanded checks to 165 tests across 20 files (closing HBSP-C1), cleared all 12 fixable dev advisories (0 prod / 0 Critical / 0 High; 3 dev-only moderate Stryker minimatch entries under dated policy exception DAP-001), added weekly dependency-audit.yml, and kept immutable v0.3.0 frozen. Zero outstanding items remain (backlog v23); Calculator Phase 2 completed on 2026-08-19, while later portfolio migrations remain unpromoted. Latest handover is v9 in session-notes/. Gates: `npm run verify`. |
| `calculator-screenplay-bdd` | NeoCognitus70/calculator-screenplay-bdd | Closed 2026-08-19; CAL-26 closed 2026-12-26 | Showcase | Closed 2026-08-19 (terminal handover v5 FINAL) with zero outstanding backlog items. Provider-switching Phase 2 CAL-22..25 is complete: the consumer pins immutable v0.3.0, owns one static composition gateway and alternate provider, and permanently gates a bounded nine-check dual-provider REST/conformance profile before the remaining unit/API/BDD tests. CAL-26 (PR #47, a982cc4, 2026-12-26; exact-head main CI run 51967223345 on Node [20, 24] and Pages run 51967223437 green, live API reference HTTP 200) added overflow HTTP 422 guarding, derived the static API example from calculate(), split REST vs browser BDD fixtures, closed CAL-C1 negative controls (67/67 verify), added weekly dependency-audit.yml (0/0 audit, 0 lockfile churn), and returned the project to closed/resting (backlog v24). The project no longer requires a sibling checkout. Runtime hot-switching, report parity, and later provider-switching phases remain unpromoted. Static API docs: https://neocognitus70.github.io/calculator-screenplay-bdd/. Latest handover is v7 in session-notes/. Gates: `npm run verify`. |
| `gb.automation.smoketests.sudoku.poc` | GBrooks1970/gb.automation.smoketests.sudoku.poc | Active | Showcase | Multi-stack POC with its own doc system. Reopened 2026-09-30 to deliver a three-stack parity evidence page (BACKLOG-075, DR-047), live the same day; BACKLOG-078 has since been resolved, CI was restored to green on 2026-11-06 (BACKLOG-082) and a weekly scheduled dependency audit was added (BACKLOG-083, DR-048). SUD-MAINT-02 (PR #153, 9a37126, 2026-12-21, main CI run 50838171000) resolved BACKLOG-103..111 (xWing/nakedPairs incremental peer invalidation, DEMOAPP003 Dockerfile, P-15 negative controls, Cucumber 13/ESLint 10, zero advisories across npm/pip/NuGet); BACKLOG-114 (PR #159, 7813a74, 2026-12-26) cleared an axios advisory; BACKLOG-112 (SUD-MAINT-03) remains the sole open item. The three-Stack deterministic solver includes Naked Pairs and X-Wing, while DEMOAPP001 also supplies the interactive tutor and puzzle generator. Browser-only visualisation evidence is published at https://gbrooks1970.github.io/gb.automation.smoketests.sudoku.poc/ and the three-stack parity evidence page, built by CI from each Stack's own results, at https://gbrooks1970.github.io/gb.automation.smoketests.sudoku.poc/parity/. The implementation Kanban board (BACKLOG-113, DR-054, PR #158, 3caea06, 2026-12-26), generated from `DOCS/.planning/backlog.md` and drift-gated in the `kanban` CI job by `portfolio-kanban-generator@1.3.0`, is published at https://gbrooks1970.github.io/gb.automation.smoketests.sudoku.poc/kanban/. Latest handover is v10 in session-notes/. Run stack defaults inside the touched stack's directory, never at the repo root. Gates: per `ci.yml` — stack jobs (demoapp001 cypress/typescript; demoapp002 pytest/python; demoapp003 specflow/csharp) + `.batch/*.ps1` parity; run the job(s) for the stack(s) touched. Deviations: backlog `DOCS/.planning/backlog.md`, implementation-logs `DOCS/.implementation-logs/`, implementation-plans `DOCS/.implementation-plans/`, reviews `DOCS/.review/`, templates `DOCS/.templates/`. |
| `bfx-ws-screenplay` | GBrooks1970/bfx-ws-screenplay | Active | Showcase | In-repo `SPECIFICATION.md` is normative (SDD) - one SPEC unit at a time; feature file reviewed before framework code; deviations need an ADR change note. `test:smoke` hits the live public API; `environment-blocked` outcomes are platform maintenance, not failures; `@extended` runs nightly only. BFX-MAINT-01 (PR #62, 0f7d0c8, 2026-12-23; main ci run 51292165824 and Pages run 51292165742 green; pre-merge dispatched extended run 50917583345 passed 23/23) retired Node 20 (ADR-009, Node >=24), upgraded Cypress 16.6.0 and preprocessor 28.0.1, expanded unit tests to 199, moved LIVE-01 to Resolved Risks with a monitoring note, added weekly dependency-audit.yml, and reduced DEP-03 to four dev-only moderate mocha@12 entries (sole open item). The implementation Kanban board, generated from `docs/backlog.md` and drift-gated in CI by a locally pinned `portfolio-kanban-generator@1.4.0`, is published at https://gbrooks1970.github.io/bfx-ws-screenplay/. Latest handover is v13 in session-notes/. Gates: `npm run typecheck`, `npm run lint`, `npm run test:smoke`. |
| `orangehrm-pim-automation` | GBrooks1970/orangehrm-pim-automation | Resting | Showcase | OrangeHRM PIM add-employee E2E (Serenity/JS + Playwright + Cucumber). Backlog is a simple table (not the scored template) with zero outstanding: Items #1-#6, CODEX-01 to CODEX-13, ORH-MAINT-01 to ORH-MAINT-04, and ORH-CAND-01/02 are all closed. Item #4 retains an accepted demo-fixture caveat but no required follow-up. ORH-MAINT-04 (PR #62, d5cb640, 2026-12-23; main Docker e2e and deploy-pages run 51292265803 green, live Serenity Reports HTTP 200) aligned Serenity/JS 3.50.0, Playwright 1.66.1 and @types/node 24.19.5 (0 npm advisories; CODEX-13 TS <6.0.0 hold preserved), hardened smoke search/row-anchored actions/auth/ownership/report-data contracts (78 unit + 11 Chromium UI contracts + 7/7 E2E), SHA-pinned Actions, and added weekly dependency-audit.yml. Latest handover is v9 in session-notes/. Live docs: gbrooks1970.github.io/orangehrm-pim-automation. Gates: per `ci.yml` — static `npx tsc --noEmit`; E2E `docker compose up -d --wait` then `npm test`. CI (Node 24.19.0) also builds Serenity living docs and deploys Pages. |
| `markdown-renderer` | GBrooks1970/markdown-renderer | Resting (product) | Showcase | A shipped product, not a Screenplay test suite: a static, offline, browser-based Markdown viewer with its own suite (36 Vitest + 26 Playwright tests incl. 6 zero-waiver WCAG A+AA states). Currently 0 outstanding (FR-1..FR-11 shipped and live; MR-MAINT-01 merged 2026-12-21 in PR #20 at 2944833, main CI/Pages run 50840688683 green, upgrading vendored DOMPurify 3.5.1 / highlight.js 11.12.0 / marked 18.4.1 with strict CSP, zero npm advisories, and weekly dependency-audit.yml), so a derive honestly returns nothing actionable. Treat its tests as the product's own suite, not portfolio Screenplay conventions. Live demo: gbrooks1970.github.io/markdown-renderer/. Latest handover is v6 in session-notes/. Gates: `npm run verify`. |
| `mobile-forex-automation` | GBrooks1970/mobile-forex-automation | Resting | Showcase | Mobile-web test-automation showcase: a deterministic forex demo SUT with Playwright Pixel and iPhone emulation, Screenplay journeys, and a Vitest-tested P&L core (140 Vitest + 36 Playwright executions incl. 9 axe-core WCAG scans). The MF-01..MF-14 roadmap, MF-MAINT-01, LIFECYCLE-P7-B3, and MF-MAINT-02 (PR #46, e7dfbab, 2026-12-21, main CI/Pages run 50840707684 green, zero npm advisories, weekly dependency-audit.yml) are complete with zero required backlog items. Live demo: gbrooks1970.github.io/mobile-forex-automation/. Latest handover is v4 in session-notes/. Gates: `npm run verify`. |
| `parabank-bank-automation` | GBrooks1970/parabank-bank-automation | Resting | Showcase | Ninth portfolio project. ParaBank (Parasoft, Apache-2.0) as a pinned, Docker-backed banking SUT (never committed here; fetched at build). Two lanes: Serenity/JS + Playwright + Cucumber UI journeys (A1-A5) and API-first stateful BDD with a portfolio-first REST-SOAP parity check (B1-B4), plus three comparison styles (`test-style-02` 12 Playwright tests, `test-style-03` 12 Serenity/JS Playwright tests, `test-style-06` 11 Postman/Newman Docker tests); the current baseline is 14 API and 8 UI scenarios plus 143 SUT-independent unit tests. PB-MAINT-01 (PR #101, ee37310, 2026-12-26; exact-head main ci run 51967345638 green incl. Pages, live / and /kanban/ HTTP 200) aligned Cucumber 13.3, Serenity/JS 3.50 and Playwright ~1.66.1 (0/0 audit, resolving PBR-09), locked `portfolio-kanban-generator@1.2.1` in `devDependencies`, added weekly dependency-audit.yml, unified `K6Runner` in `config/container-image-pins.psd1`, delivered Potential Next Steps 6 and 7 negative controls, and hardened style-03 overdraft/credential-masking gates (docs/backlog.md v60, zero open items). PBR-01, PBR-04 and PBR-05 remain `RECORDED` LOW risks, mapped to Parked rather than open work; a future upstream SUT pin bump (DR-PB-02) is a revisit trigger, not a current backlog item. Two lane-behaviour facts a fan-out must not re-derive: under DR-PB-11 container-image registry drift only WARNS during a build and is fatal only in `build-sut.ps1 -ValidateImagePinsOnly` and the scheduled `pin-drift` workflow, which raises a tracking issue; and stale or unprovenanced performance evidence is withheld from the published /perf/ page rather than failing the deploy. Decisions are in docs/decision-register.md; latest handover is v9 in session-notes/. The implementation Kanban board, generated from `docs/backlog.md` and drift-gated in the `static` CI job by local `portfolio-kanban-generator@1.4.0` (`npm run lint:kanban`), is published at https://gbrooks1970.github.io/parabank-bank-automation/kanban/. Gates: per `ci.yml` — static `npm run typecheck`; E2E `pwsh ./scripts/build-sut.ps1; docker compose up -d; pwsh ./scripts/gate.ps1` then `npm run verify`. docs/project-contract.md is the first-hit gate source. npm run verify runs both lanes + smoke-safety + the Serenity report content check (needs Playwright Chromium and a JDK, both installed in CI); the boot gate precedes verify.. |
| `juice-shop-dast-automation` | GBrooks1970/juice-shop-dast-automation | Closed 2026-09-10; DAST-M6 closed 2026-12-21 | Showcase | Eleventh portfolio project, and the portfolio's first security lane. A delivered DAST showcase: an OWASP ZAP passive baseline scan plus BDD exploit-confirmation scenarios against a pinned, intentionally-vulnerable OWASP Juice Shop 20.1.1 (MIT) training target -- not a real product; its findings are expected and every surface is labelled. The positive-detection gate asserts the expected security-misconfiguration and information-disclosure classes (a passive baseline detects no injection classes), while four BDD scenarios (SQL-injection login bypass, confidential-file exposure, poison-null-byte filter bypass, and IDOR) supply the active-exploitation proof a passive scan cannot. All phases DAST-P0..P5, the Gemini review remediation, and DAST-M3..M6 are complete. DAST-M6 (PR #18, ea2e85a, 2026-12-21; 3/3 repeatability run 50673377795, main CI/Pages run 50840765196 green) removed host port publishing from run-scan, enforced loopback-only targets, closed DAST-C1 CLI negative controls (79 unit tests), discharged DAST-M2 (SHA-pinned upload-artifact v7), cleared npm audit to zero, added weekly dependency-audit.yml, and returned the project to resting (backlog v17). R1/R2 are standing mitigations and DAST-M1 is a dormant conditional trigger, not open work. Design and decisions D2.1a-D2.7a are in docs/dast-lane-design.md; images are digest-pinned (Juice Shop 20.1.1, OWASP ZAP 2.17.0), and a pin bump re-triggers the Phase 0 probe (backlog DAST-M1). The labelled report is published at https://gbrooks1970.github.io/juice-shop-dast-automation/. Latest handover is v6 in session-notes/. Gates: per `ci.yml` — static `npm run verify`. npm run verify (typecheck + 79 unit tests) is Docker-free and is the orchestration-safe gate. The ZAP scan (npm run dast) and the BDD exploit confirmations (npm run bdd) are self-contained -- each boots the pinned Juice Shop container and tears it down -- and run in CI (.github/workflows/ci.yml), not in verify. The pass/fail signal is npm run scan:verdict (which parses report.json), not zap-baseline.py's exit code, which is always non-zero on this deliberately-vulnerable target.. |
| `auth-separation` | GBrooks1970/auth-separation | Closed 2026-08-17 | Methodology | Twelfth portfolio project and the portfolio's Specification Driven Development exemplar: a complete, technology-agnostic spec set for separating authentication (AuthN, PCI scope), authorisation (AuthZ, SOC 2 scope) and user information (GDPR scope) into three independent services, with a separated decision audit store. The reviewed deliverable is the contracts -- three OpenAPI 3.1 documents, an AsyncAPI 3.0 event contract, Gherkin acceptance criteria in `features/`, three compliance documents, a database spec and a deployment-topology design doc -- and the first commit is the spec set alone, so the repository itself is the evidence that specification preceded code. Since `ADR-0005` it also builds a **bounded slice**: one generated 501 server stub per contract (`AUTH-020`, `AUTH-021`, `AUTH-022` all complete), generated in full and never hand-edited, with CI regenerating and reporting any drift. **Nothing behind the stubs is implemented** and the remaining 46 tickets stay parked (`5 Done / 0 Ready / 46 Parked`), so three endpoints returning 501 must not be described as a working auth system. Read `auth-separation_architecture_v1.md` before the three API specs; cross-service state travels only via AsyncAPI events and there is no shared database. `docs/backlog.md` owns ticket status while `docs/kanban-content.json` owns ticket content for the published offline board at https://gbrooks1970.github.io/auth-separation/. AS-11 (PR #27, 61e7e6e, 2026-12-23; main CI run 51292200235 and Pages run 51292200387 green) fixed NSwag optional nullable DTO fidelity and AuthZ subjects XOR schema (112 .NET 9 tests + 17 script tests, closing AS-C1), cleared npm/NuGet audits to zero, SHA-pinned Actions, and added weekly dependency-audit.yml while keeping `ADR-0005` unchanged. `ADR-0007` (PR #33, 3e69401, 2026-12-26) moved the board to the shared `risk-block` format, now read by a pinned `portfolio-kanban-generator@1.4.0`: every status is now authored, so readiness is no longer derived from dependencies, and the board adds the ten resolved `AS-nn` items to the 51 tickets. Latest handover is v9 in session-notes/. Gates: `npm run verify`, `dotnet test AuthSeparation.sln`, `npm run lint:generated`, `npm run audit:deps`. |
| `auth-separation-screenplay-poc` | GBrooks1970/auth-separation-screenplay-poc | Delivered 2026-08-18 | Showcase | Thirteenth portfolio project and the portfolio's pedagogical multi-stack showcase of Specification-Driven Development (SDD) integrated with Behaviour-Driven Development (BDD) using the Screenplay design pattern. Demonstrates clean separation across Authentication (AuthN), Authorisation (AuthZ), and User Profile APIs (12 REST operations). A canonical set of BDD Gherkin feature files in `features/` (48 scenarios across 9 files) plus 28 unit tests serves as the single source of truth across both the Node.js reference cluster and the Polyglot cluster (Python FastAPI AuthZ and C# .NET 9 ASP.NET Core User Profile). AUTH-POC-MAINT-02 (PR #37, 305a393, 2026-12-23; main CI run 51292128603 and Pages run 51292128547 green; live API docs HTTP 200 at https://gbrooks1970.github.io/auth-separation-screenplay-poc/) cleared all Node/Python/.NET 9 advisories to zero, added weekly dependency-audit.yml, hardened fail-closed OpenAPI/docs/internal-route gates, and reconciled backlog v25 with zero open items. Latest handover is v7 in session-notes/. Gates: `npm run verify`. |
| `saleor-graphql-automation` | GBrooks1970/saleor-graphql-automation | Resting (SGR-MAINT-06 closed 2026-12-23; 20/20 Done) | Showcase | Fourteenth portfolio project (P-12). Production-grade GraphQL e-commerce automation showcase built on Saleor 3.23 (BSD-3-Clause) using the Screenplay Pattern, Serenity/JS 3.50, Cucumber 13, and TypeScript. Demonstrates contract testing via GraphQL Inspector schema diff gates, stateful BDD journeys across catalogue browsing, customer authentication, multi-line checkout, and staff fulfilment, with read-only smoke safety profiles, Docker Compose SUT orchestration, and living documentation at https://gbrooks1970.github.io/saleor-graphql-automation/. SGR-MAINT-06 (PR #37, 739ecdf, 2026-12-23; main CI run 51292234503 green, live Pages HTTP 200) closed SGR-MAINT-02 Stage B, cleared npm audit to zero, added weekly dependency-audit.yml, hardened smoke/contract/fulfilment/mock/NFR-1 latency gates (111 unit + 50 contract + 3 smoke + 9 API), and transitioned the project to resting (20/20 Done). The implementation Kanban board, generated from `docs/backlog.md` and checked in CI by `npm run lint:kanban` with local `portfolio-kanban-generator@1.4.0`, is published at https://gbrooks1970.github.io/saleor-graphql-automation/kanban/. Latest handover is v10 in session-notes/. Gates: `npm run verify`. |
| `tradeblotter-wpf-screenplay` | GBrooks1970/tradeblotter-wpf-screenplay | Active | Showcase | C#/.NET 9 Windows desktop automation project. WPF trading blotter, vendor-neutral driver contract with FlaUI.UIA3 and Appium WinCore adapters, Screenplay core, Reqnroll scenarios and a Windows CI gate (TB-01 to TB-08A complete; TB-MAINT-01 merged 2026-12-21 in PR #23 at a528f4c, Windows desktop CI run 50840724682 green with 100 default tests + 10 WinAppDriver BDD scenarios, root MIT LICENSE, 0 NuGet and 0 non-bundled npm advisories, and weekly dependency-audit.yml). TB-07B (PR #25, 852f5c1, 2026-12-24; main CI run 51661343412 green, 98 default tests + 10 WinCore BDD scenarios) replaced the deprecated appium-windows-driver with appium-wincore-driver@6.2.5 and removed both dependency-audit exceptions. Parked by owner decision (21 September 2026) until a licensed Ranorex SDK is available; TB-08B (native Ranorex adapter and three-driver comparison) remains open and blocked. Latest handover is v3 in session-notes/. The implementation Kanban board, generated from `docs/backlog.md` and drift-gated in the `kanban` CI job by `portfolio-kanban-generator@1.4.0`, is published at https://gbrooks1970.github.io/tradeblotter-wpf-screenplay/. Gates: `dotnet build src/TradeBlotter.Sut/TradeBlotter.Sut.csproj --configuration Release`, `dotnet build probes/TradeBlotter.Probe/TradeBlotter.Probe.csproj --configuration Release`, `dotnet build src/TradeBlotter.Framework/TradeBlotter.Framework.csproj --configuration Release`, `dotnet test tests/TradeBlotter.Framework.Tests/TradeBlotter.Framework.Tests.csproj --configuration Release --filter TestCategory=Unit`, `dotnet build src/TradeBlotter.Screenplay/TradeBlotter.Screenplay.csproj --configuration Release`, `dotnet test tests/TradeBlotter.Screenplay.Tests/TradeBlotter.Screenplay.Tests.csproj --configuration Release --filter TestCategory=Unit`. |
| `loan-origination-parity` | GBrooks1970/loan-origination-parity | All 4 phases complete 2026-09-28; LOAN-MAINT-02 closed 2026-12-26 | Showcase | UK unsecured-loan origination workbench: one domain engine exercised through an in-memory core, a Node.js REST API, an Angular SPA and a Next.js backend-for-frontend by a single Serenity/JS Screenplay harness reading one Gherkin store (106 scenarios, 330/330 four-surface parity). The CI parity gate compares scenario counts and step text per folder across surfaces; server-side authorisation is proven by forced-command scenarios that bypass the UI. Phase 4 stability proof: 10/10 dispatched runs green on first attempt (2026-09-28). LOAN-MAINT-02 (PR #37, 8bfbfa4, 2026-12-26; exact-head main CI run 51967286568 passed all 8 jobs incl. Pages, live / and /kanban/ HTTP 200) aligned Angular 22.3.4 and Serenity/JS 3.50.0 (0/0 audit), added weekly dependency-audit.yml, enforced API auth-before-validation and OpenAPI closure, eliminated redundant UI reloads, closed Potential Next Step 6 with zero-skip parity negative controls (62/62 unit/contract/tools tests), and replaced shell: true with portable Windows runners. Backlog v20 has zero open risks and rests cleanly; optional future work remains unpromoted. The implementation Kanban board, generated from `docs/backlog.md` and drift-gated in the `static` CI job by a pinned `portfolio-kanban-generator@1.4.0` (`npm run lint:kanban`), is published at https://gbrooks1970.github.io/loan-origination-parity/kanban/. Latest handover is v5 in session-notes/. Gates: `npm run verify`. Deviations: adr `docs/decision-register.md`. |
| `credit-dashboard-sut` | GBrooks1970/credit-dashboard-sut | Closed 2026-10-23: Phase 5 complete (exit gate met 2026-10-20, DR-067), independently reviewed (CDS-38, CDS-48; DR-065, DR-068); all 30 bug flags caught, visual regression on Linux CI, the Serenity report published beside the board | Showcase | Fictional UK credit-health dashboard (ScoreHarbour) built as a system under test, specification first: one OpenAPI contract drives an ASP.NET Core minimal API, a React UI, a Prism mock and a Serenity/JS harness from one Gherkin store (73 scenarios; every business rule tagged). Phase 0 accepted 2026-10-05 (DR-038) and lifted from the frozen project-specs/ pack. Phase 1 closed 2026-10-07: a pinned Prism mock serves all 36 contract operations, a typed TypeScript client is generated from the contract, and a Kanban board is drift-checked, all in CI. Phase 2 exit gate met 2026-10-07 (DR-049) after three independent re-review passes. Phase 3 exit gate met 2026-10-10 (DR-058): an ASP.NET Core minimal API on .NET 10 serves all 36 contract operations from an in-memory store (7 test control, 29 business), validating every request against the contract at the edge (DR-050) and every served response in its own tests; the business and profile rules are a pure C# library tagged by rule ID (234 tests) and the service has 309 tests (DR-051 to DR-055). Schemathesis 4.29.4 runs clean against the live service on every commit (CDS-23, DR-056), and a standalone Serenity/JS harness runs the 59 @api scenarios against it with every response validated against the contract (CDS-22, DR-057). The gate is recorded in decision brief 10 with its exceptions listed. Phase 4 exit gate met 2026-10-13 (DR-063, decision brief 12): a React 19 UI (Vite, TypeScript, React Router) is served by the service, and all 41 @ui scenarios (51 executions) run against it through the same Serenity/JS harness and Gherkin store, with 135 component tests and an axe-core scan of 37 pages and states with zero violations (WCAG 2.0 to 2.2 A and AA), the three layouts checked, and a separate CI job; the 59 @api scenarios still run in the fourteen-step gate. The gate is recorded with its exceptions listed. The independent review of the UI and harness (CDS-38, closed 2026-10-18, DR-065) ran two fresh-context rounds and its fixes are merged: every response object in the contract is closed, and at the close of the flags (CDS-42) the service has 437 tests, the rules 239 and the UI 208 component tests, with 60 @api and 59 @ui executions, 124 axe-core scans, 288 layout checks and 32 visual screenshots. The details-edit request body is typed per field in contract v16 (CDS-28), the remaining Phase 2 review Notes were closed in CDS-24, and the Kanban board is published on GitHub Pages (CDS-30). Phase 5 (defects and evidence) is complete: the flag mechanism and proof runner (CDS-39) and all 30 bug flags (CDS-40 to CDS-42) are done, and npm run check:bug-flags catches 30 of 30 for the stated reason (7 API flags, plural, 11 UI display and semantics flags and 11 behaviour flags, two of them in the service); visual regression (CDS-43) is done: 32 screenshots at 375 and 1280 px in the light and dark theme are compared with baselines made on Linux CI, and two flags are each also caught by one image; the Serenity report of the scenario runs (119 test cases, all passing) is published at /report/ beside the Kanban board on GitHub Pages, built by CI from the runs that gate each pull request (CDS-44, DR-066); the Phase 5 exit gate was met on 20 October 2026 (CDS-45, DR-067, decision brief 14) with its exceptions recorded, and an independent review of the Phase 5 additions (CDS-48: two blind reviewers, five slices of fixes, a confirmation pass that found and fixed a regression of the author's own, and a second round of fixes; DR-068) is done, with its known limits recorded. The project was closed on 23 October 2026 (terminal handover v22, FINAL); narrow post-closure maintenance CDS-MAINT-01 merged on 2026-12-21 (PR #156, 3f4b974; main CI run 50840782380 and Visual run 50840782485 green; react-router 8.5.4, vite 8.3.7, CDS-C3/CDS-C4 negative controls, weekly dependency-audit.yml, Kanban unchanged at 48/48 Done), and the project returned to closed in paired handover v23. The stretch profile pages and the container image remain deferred. Gates: `npm ci && npm run verify`. Deviations: backlog `DOCS/backlog.md`, adr `DOCS/decision-register.md`, implementation-logs `DOCS/implementation-logs/`, implementation-plans `DOCS/implementation-plans/`. |
| `azure-dotnet-platform` | GBrooks1970/azure-dotnet-platform | Milestone A1 (remote state and pipeline identity) in progress: bootstrap Terraform and the infrastructure gate merged; first Azure apply and pipeline run wait on the owner's sign-in; A0 owner steps (Azure DevOps grant, budget) open; repository private | Hidden | Project A of the skill-gap plan (portfolio-docs/project-discovery/PORTFOLIO_SKILL_GAP_PROJECT_PLANS_v2_2026-11-02.md): a tested .NET 10 API deployed to Azure Container Apps by Azure Pipelines YAML, with Terraform (plan on PR, apply after approval), Key Vault, Entra ID and OpenTelemetry to Grafana Cloud. The system under test is an image built from a pinned commit of the closed credit-dashboard-sut, which has no release tag (ADR 0002). Private until it has evidence to publish. The A0 gate checks the pinned tool versions in versions.md (azure-dotnet-platform#2); the A1 gate checks the Terraform offline, with no Azure credentials (azure-dotnet-platform#5). Gates: `pwsh -NoProfile -File tools/check-versions.ps1`, `pwsh -NoProfile -File tools/check-infra.ps1`. |
| `energy-supplier-portal-automation` | GBrooks1970/energy-supplier-portal-automation | Resting (ESP-MAINT-01 closed 2026-12-21; Phases 0-3 + Tranche 1 review remediation delivered) | Showcase | Seventeenth portfolio project (P-16). Contract-first UK renewable energy supplier SUT (C# / .NET 10 ASP.NET Core Minimal API + responsive React/Vite customer portal) paired with a plain @playwright/test + TypeScript suite across six projects (api, desktop-chromium, mobile-pixel, mobile-iphone, resilience, a11y) plus a k6 month-end surge script. Covers meter reading validation, integer-pence UK billing (5% domestic VAT), one-off payments, public postcode tariff quotes and Smart EV/Heat Pump switching, smart usage analytics, Direct Debit bounds, Solar Export / Feed-in Tariff (FiT) multipart photo MIME + magic-byte signature validation, local-only guarded fault injection (503, timeout, malformed-json, offline recovery), and 8-state zero-waiver WCAG A+AA accessibility checks. Phases 0-3 and Tranche 1 review remediation ESP-MAINT-01 (PR #5, d789e7d, 2026-12-21; main verify run 50840744908 green) delivered 32 .NET 10 tests, 55 Playwright tests, 0 npm and 0 NuGet vulnerabilities, fail-closed audit tooling, weekly dependency-audit.yml, and standalone development workflow governance, leaving zero active open risks (ESP-DEPS-MAJORS recorded LOW deferred). Latest handover is v2 in session-notes/. The implementation Kanban board, generated from `docs/backlog.md` and drift-gated in the `verify` CI job by a pinned `portfolio-kanban-generator` (`npm run lint:kanban`), is published at https://gbrooks1970.github.io/energy-supplier-portal-automation/. Gates: `npm run verify`. |
| `portfolio-prompts` | NeoCognitus70/portfolio-prompts | Meta (self-onboarded) | Methodology | The prompt library itself. Single-project prompts (`resume-session`, `derive-worklist`, `loop-worklist`, `write-implementation-log`, `write-code-review`, `write-project-in-depth-report`) may target `PROJECT=portfolio-prompts`. Not a target of the orchestration fan-outs. Gates: `python tools/check-library.py`. |
<!-- REGISTRY:END -->

> **Generated table — do not hand-edit.** The rows between the markers above are generated from
> [`registry.yml`](registry.yml) (the source of truth that tooling and skills load) by
> [`tools/render-registry.py`](tools/render-registry.py). To change a row, edit `registry.yml` and
> run `python tools/render-registry.py`; `--check` exits non-zero if the table is stale. See
> [project-layout.md](project-layout.md) §"Machine-readable registry".

**Lifecycle labels:** `Active` means the canonical backlog contains open work; `Resting` means it
has zero outstanding items; `Meta` identifies control-plane tooling. Lifecycle does not decide
fan-out eligibility: resting projects remain orchestration targets, while the separate
`orchestration_target` field is authoritative.

**Presentation roles:** every project row independently declares `showcase`, `methodology`, or
`hidden`. Showcase rows feed the public project collection and count; methodology rows are public
support/tooling but never count as showcases; hidden rows remain registered without public
presentation. The public copy and order live in the landing repository under the contract recorded
by [`GBrooks1970/portfolio` decision 001](https://github.com/GBrooks1970/portfolio/blob/main/docs/decisions/001-presentation-ownership.md).

### Classified support repositories

`registry.yml` classifies `portfolio-landing`
([`GBrooks1970/portfolio`](https://github.com/GBrooks1970/portfolio)) as the active public
presentation surface. It is a support repository, not a registered test-automation `PROJECT=`,
and is explicitly excluded from orchestration fan-outs.

Engineers working on existing projects can consult the resting `swag-labs-playwright`
repository for [Playwright and TypeScript worked examples](https://github.com/GBrooks1970/swag-labs-playwright),
and the resting `swag-labs-handbuilt` repository for the companion
[hand-built Playwright and TypeScript exploration exercise](https://github.com/GBrooks1970/swag-labs-handbuilt).

## Development Workflow

  - **What governs this change?** Start with the [backlog](docs/backlog.md),
    [working agreement](project-layout.md#implementation-approval) and
    [plan index](docs/implementation-plans/_index.md). A cross-repository
    decision may cover this library. If the original is unavailable locally,
    ask the owner to confirm its version, scope and authority before acting.
  - **Does it need a plan?** Record the reason for exempt work such as
    investigation, planning or routine factual updates. For substantive
    changes, copy the [template](docs/templates/implementation-plan.template.md)
    into `docs/implementation-plans/`, index the proposal and present it in
    full. Stop for explicit owner approval of that version.
  - **May work proceed?** Record the owner role, date, scope and merge limits.
    Commit the approved plan and index before implementation. Recheck at
    start, on resume, each iteration and before delegation. Hold missing,
    withdrawn or superseded approval. A material change requires a new
    version, reciprocal links and fresh approval.
  - **What proves delivery?** Run the checks below and keep evidence of
    results and skips. Open a scoped draft and obtain a separate decision
    for each merge. Recheck the integrated revision, then record outcomes
    and remaining work in the plan, index, backlog and handover.
    Plugin and package publication require separate authority.

From the library root use Python 3.13 with the
[pinned requirements](requirements-dev.txt) and Node available.

```sh
python tools/render-registry.py --check
python tools/check-library.py
python -m unittest discover -s tools/tests
```

Repeat in a standalone checkout and in the workspace. Name the checkout
`portfolio-prompts` so it matches the plugin manifest. Only the workspace
can check sibling folders and handover pairs. After editing
[registry.yml](registry.yml), run `python tools/render-registry.py` to refresh
the table above, then rerun the checks.

## Prompts

**Typical lifecycle** (single project):
`resume-session` -> select an item -> `write-implementation-plan` -> **owner approval** ->
`loop-worklist` -> `write-implementation-log` / `write-walkthrough` ->
`write-code-review` -> `write-handover` -> `close-project`.
The `run-project-cycle` **conductor** sequences a review-driven cycle of these steps end to end for
one project (`review -> triage -> plan -> approval -> loop -> log -> walkthrough -> handover -> optional close`), with entry/exit gates
and owner checkpoints between stages; it delegates each stage to that stage's prompt and never
re-implements one.
Before a project's first lifecycle, `onboard-project` establishes its backlog/scaffold and registry
entry through staged PRs.
The three `*-all-*` orchestrators (`derive-all-worklists`, `loop-all-worklists`,
`review-all-projects`) fan the corresponding single-project step across the whole registry in one
pass. Each starts with the registry-driven read-only
[`workspace_preflight.py`](tools/workspace_preflight.py) safety report before launching any agent.
`portfolio-status` is a read-only portfolio snapshot outside the lifecycle,
`portfolio-reviews-summary` compiles and refreshes the central cross-portfolio review index, while
`write-project-in-depth-report` creates a read-only historical/design dossier for one registered
project, and `github-repo-analysis-prompt.md` is general-purpose and not registry-bound (see below).
After a code review, `triage-review-findings` is the optional explicit route from one named review
to the next approved worklist.

| Prompt | When to use | What it does |
|---|---|---|
| [onboard-project.prompt.md](onboard-project.prompt.md) | Adding an existing local repository to the portfolio | Discovers and proposes the project's registry metadata, gates, backlog, and recommended scaffold; after explicit approval, publishes a target scaffold PR when needed, waits for it to merge, then publishes the generated registry-row PR — never merges either. |
| [write-handover.prompt.md](write-handover.prompt.md) | End of a session | Reconciles the project's `docs/backlog.md` (source of truth), then writes the next root-tracked `{PROJECT}_session-notes` handover pair (`.md` + generated `.html`) into `session-notes/`, superseding the previous version. |
| [resume-session.prompt.md](resume-session.prompt.md) | Start of a session | Loads the project's latest handover from `session-notes/` (or bootstraps from the backlog if none exists), cross-checks it against the backlog and the live repo, and proposes the resume point — then waits for confirmation. |
| [write-implementation-log.prompt.md](write-implementation-log.prompt.md) | After a dev task | Writes a new immutable implementation log into `{PROJECT}/docs/implementation-logs/` from the project's template. |
| [write-walkthrough.prompt.md](write-walkthrough.prompt.md) | End of a discrete batch of work | Generates a structured, evidence-grounded walkthrough document into `{PROJECT}/docs/walkthroughs/` (and native `walkthrough.md` in Antigravity) recording changes, test evidence, operational state, and next actions. |
| [write-code-review.prompt.md](write-code-review.prompt.md) | Code review | Uses `templates/code-review.template.md` and the project's `docs/backlog.md` to write a comprehensive review into the repo's `.review/` folder. |
| [write-project-in-depth-report.prompt.md](write-project-in-depth-report.prompt.md) | Understanding one registered project in depth | Keeps the target repo read-only, analyses every meaningful tracked text file plus full Git history, and writes a versioned Markdown/HTML dossier under `portfolio-in-depth-reports/{PROJECT}/`: intention, current design/output, implementation chronology, reconciled status, and documented versus inferred future direction. |
| [write-sut-architecture-report.prompt.md](write-sut-architecture-report.prompt.md) | Understanding a System Under Test (SUT) architecture in depth | Keeps the target repo read-only, analyses domain models, runtime state transitions, threading, UIA3/API automation seams, and Screenplay pattern integration, writing a pedagogical report under `portfolio-pedagogical-reports/`. |
| [triage-review-findings.prompt.md](triage-review-findings.prompt.md) | Turning one named review into planned work | Reads the named review, deduplicates and backlog-checks its findings, presents prioritised candidates for explicit user approval, then writes the canonical root-tracked portfolio worklist without actioning the project. |
| [review-all-projects.prompt.md](review-all-projects.prompt.md) | Reviewing the whole portfolio | Orchestration fan-out, **evidence-only**: one parallel sub-agent per registry project, each following write-code-review for its project (review artefacts committed on a branch + PR, never merged); collates top findings into a cross-portfolio synthesis of common themes and highest-severity issues. |
| [write-implementation-plan.prompt.md](write-implementation-plan.prompt.md) | Designing one change | Save, index and present the proposal. Stop for explicit version approval. |
| [derive-worklist.prompt.md](derive-worklist.prompt.md) | Preparing work before a loop | Derivation only, **no actioning**: orients from handover + backlog, derives and cross-checks the items, writes root-tracked `WORKLIST_{PROJECT}.md` in exactly the format the loop consumes, and reports a detailed per-item breakdown in chat for review. |
| [derive-all-worklists.prompt.md](derive-all-worklists.prompt.md) | Preparing work portfolio-wide | Orchestration fan-out, **no actioning**: one parallel sub-agent per registry project, each following derive-worklist for its project; collates all breakdowns, guard-stops, and user decisions into a single report. |
| [loop-worklist.prompt.md](loop-worklist.prompt.md) | Working through an ordered list of steps | Completes one worklist item per invocation or scheduled iteration — implement → validate → verify → commit → record — with root-tracked `WORKLIST_{PROJECT}.md` as its control record, stop conditions, and a closing report. Claude Code may repeat it with `/loop`; Codex uses an explicit skill invocation or a separately requested automation. |
| [run-project-cycle.prompt.md](run-project-cycle.prompt.md) | Running one project through a full improvement cycle | Single-project **conductor**, **mutating but checkpointed**: sequences `write-code-review → triage-review-findings → loop-worklist → write-implementation-log → write-handover → optional close-project` with entry/exit gates, a reconcile-before-starting preflight, and owner stops (triage candidate list, each merge, close). Delegates each stage to its canonical prompt; never re-implements a step and never a portfolio fan-out. |
| [loop-all-worklists.prompt.md](loop-all-worklists.prompt.md) | Actioning all prepared worklists at once | Orchestration fan-out that **mutates**: one sub-agent per project with unchecked worklist items, each executing loop-worklist iterations consecutively (commit + PR per its rules, never merging); coupled projects (e.g. calculator → hand-baked sibling build) share one sequential agent; collated report of commits, PRs, and blocked questions. |
| [portfolio-status.prompt.md](portfolio-status.prompt.md) | Checking the whole portfolio without changing it | Read-only aggregation across every registry project: local repo state, open backlog counts, latest handover, open PRs, and default-branch CI; reports unavailable evidence and registry-drift candidates instead of mutating or guessing. |
| [portfolio-reviews-summary.prompt.md](portfolio-reviews-summary.prompt.md) | Generating or inspecting the portfolio code reviews index | Evaluates all registered showcase projects, inspects or regenerates the central `portfolio-reviews/` summary index and HTML view via `tools/build-portfolio-reviews.py`, and reports latest review status and links. |
| [close-project.prompt.md](close-project.prompt.md) | Final session of a project | Verifies every public-facing claim the README makes, reconciles the backlog one last time, retires `WORKLIST_{PROJECT}.md`, and writes a terminal handover marked FINAL. |

### General-purpose (not registry-bound)

| Prompt | When to use | What it does |
|---|---|---|
| [github-repo-analysis-prompt.md](github-repo-analysis-prompt.md) | Understanding or evaluating **any** repository (typically one outside this portfolio) | Standalone, evidence-based, pedagogical technical report on a repo by URL or path: purpose, architecture, data flow, SOLID, an ISTQB-aligned test-strategy review, a dependency/security/licence pass, risks, and an improvement roadmap. Takes **no `PROJECT=`** and is not bound to the registry. Depth-controlled (`summary`/`standard`/`deep-dive`). For an onboarded project use `write-code-review` for findings or `write-project-in-depth-report` for the descriptive historical dossier. |

**Conventions the prompts rely on** (full detail in [project-layout.md](project-layout.md)):
- Every orchestration fan-out first runs `python <LIBRARY_ROOT>/tools/workspace_preflight.py` after
  resolving the absolute library root per [project-layout.md](project-layout.md);
  blocked targets are excluded/reported and warnings qualify the local evidence.
- Source of truth: `{PROJECT}/docs/backlog.md`.
- Handovers live in the root support repository's `../session-notes/`, named
  `{PROJECT}_session-notes_v{N}_{YYYYMMDD}T{HHMM}Z.{md,html}`. The Markdown/HTML pairs are tracked
  there; only generated `session-notes/manifest.json` remains untracked.
- In-depth reports live in the root support repository's
  `../portfolio-in-depth-reports/{PROJECT}/`, named
  `{PROJECT}_in-depth-report_v{N}_{YYYYMMDD}T{HHMM}Z.{md,html}`. Markdown is authoritative; HTML is
  generated mechanically; the target project remains read-only.
- Worklists live at the portfolio root as root-tracked `WORKLIST_{PROJECT}.md` control records;
  they never enter a target project's history.
- Implementation logs live **inside each repo** at
  `{PROJECT}/docs/implementation-logs/YYYY-MM-DD_short-slug.md` (tracked, append-only).
- Walkthroughs live **inside each repo** at
  `{PROJECT}/docs/walkthroughs/YYYY-MM-DD_short-slug.md` (and at `<portfolio root>/docs/walkthroughs/` for portfolio-level tasks; tracked, append-only).
- Validation gates resolve: project contract → registry-row gates → `npm run verify` → stack
  defaults (run inside the touched stack's directory in multi-stack repos) → ask.

## Invocation

Two equivalent forms (both require `PROJECT=` — without it the agent stops and asks):

1. **Paste:** open the `.prompt.md`, copy the text below the introduction divider after the closing YAML delimiter, prepend
   `PROJECT=<folder>`, and paste it to the agent.
2. **Read and follow:** point the agent at the file in a single chat message —
   `Read and follow portfolio-prompts/<name>.prompt.md using PROJECT=<folder>`.
   The agent reads the file and follows the body below the `---` divider; the header above the
   divider is guidance for humans, not part of the instructions.

**Exceptions:** one `loop-worklist.prompt.md` invocation completes one item. Claude Code may repeat
it via `/loop`; Codex may invoke its skill again or use a separately requested automation.
`onboard-project` requires a prospective local `PROJECT` that is **not yet** a registry row and may
take `GITHUB=<owner/repo>` when the checkout remote is not sufficient.
The portfolio-scoped orchestrators (`derive-all-worklists`, `loop-all-worklists`,
`review-all-projects`), the read-only `portfolio-status`, the central `portfolio-reviews-summary`, and the general-purpose
`github-repo-analysis-prompt.md` take **no `PROJECT=`** — the orchestrators and status prompt target
the whole registry, while the analysis prompt targets an arbitrary repo supplied by URL or path.

### Quick Reference: One Example per Prompt

> [!TIP]
> **Ready-to-Use Invocation Examples:** Paste any line directly into your agent prompt.
> For project-specific prompts, replace `PROJECT=<folder>` with your target directory from [`registry.yml`](registry.yml). All prompt paths use OS-neutral forward slashes.

#### 1. Project Onboarding & Setup
```text
Read and follow portfolio-prompts/onboard-project.prompt.md using PROJECT=mobile-forex-automation GITHUB=GBrooks1970/mobile-forex-automation
```

#### 2. Active Session & Iteration Flow
```text
# Start session: load latest handover and align resume point
Read and follow portfolio-prompts/resume-session.prompt.md using PROJECT=calculator-screenplay-bdd

# Plan worklist: derive actionable items from backlog/handover without mutating
Read and follow portfolio-prompts/write-implementation-plan.prompt.md using PROJECT=bfx-ws-screenplay ITEM=LIVE-01
Read and follow portfolio-prompts/write-implementation-plan.prompt.md using PROJECT=root TASK="Document the portfolio lifecycle"
Read and follow portfolio-prompts/derive-worklist.prompt.md using PROJECT=calculator-screenplay-bdd

# Execute worklist: complete one item (implement -> test -> verify -> commit)
Read and follow portfolio-prompts/loop-worklist.prompt.md using PROJECT=calculator-screenplay-bdd

# Continuous execution loop (Claude Code /loop feature)
/loop Read and follow portfolio-prompts/loop-worklist.prompt.md using PROJECT=calculator-screenplay-bdd

# Record development task: append an immutable implementation log entry
Read and follow portfolio-prompts/write-implementation-log.prompt.md using PROJECT=magento-checkout-automation

# Record batch walkthrough: dual-destination empirical evidence artifact
Read and follow portfolio-prompts/write-walkthrough.prompt.md using PROJECT=saleor-graphql-automation

# End of session: reconcile backlog and generate versioned handover pair
Read and follow portfolio-prompts/write-handover.prompt.md using PROJECT=hand-baked-screenplay-pattern
```

#### 3. Single-Project End-to-End Conductor
```text
# Multi-stage conductor: sequence review -> triage -> plan -> approval -> loop -> log -> walkthrough -> handover
Read and follow portfolio-prompts/run-project-cycle.prompt.md using PROJECT=orangehrm-pim-automation
```

#### 4. Quality Reviews, Triage & Deep Dossiers
```text
# Code review: write comprehensive review into project's .review/ folder
Read and follow portfolio-prompts/write-code-review.prompt.md using PROJECT=gb.automation.smoketests.sudoku.poc

# Triage findings: turn named review into approved root worklist
Read and follow portfolio-prompts/triage-review-findings.prompt.md using PROJECT=calculator-screenplay-bdd REVIEW=.review/CODE_REVIEW_<agent>_v<N>_<timestamp>

# Historical in-depth dossier: read-only full Git history and architecture analysis
Read and follow portfolio-prompts/write-project-in-depth-report.prompt.md using PROJECT=calculator-screenplay-bdd

# Pedagogical SUT architecture report: read-only domain, threading, and accessibility evaluation
Read and follow portfolio-prompts/write-sut-architecture-report.prompt.md using PROJECT=tradeblotter-wpf-screenplay SUT_PATH=src/TradeBlotter.Sut
```

#### 5. Whole-Portfolio Orchestration & Status
```text
# Derive worklists across all registry projects in parallel
Read and follow portfolio-prompts/derive-all-worklists.prompt.md

# Review all registry projects in parallel with evidence branches/PRs
Read and follow portfolio-prompts/review-all-projects.prompt.md

# Action all open worklists across the portfolio consecutively
Read and follow portfolio-prompts/loop-all-worklists.prompt.md

# Whole-portfolio read-only snapshot: Git status, open items, CI, and drift
Read and follow portfolio-prompts/portfolio-status.prompt.md

# Generate, audit, or refresh central portfolio code reviews summary index
Read and follow portfolio-prompts/portfolio-reviews-summary.prompt.md
```

#### 6. Project Retirement & External Analysis
```text
# Final session: verify claims, reconcile backlog, and mark handover FINAL
Read and follow portfolio-prompts/close-project.prompt.md using PROJECT=magento-checkout-automation

# Standalone repository analysis (external repo, URL or path, zero-config)
Read and follow portfolio-prompts/github-repo-analysis-prompt.md
```

(Optional parameters ride the same line, e.g.
`... derive-worklist.prompt.md using PROJECT=<folder> WORKLIST=<path-or-description>`.)

## Use as plugin skills (Claude Code and Codex)

This repo is a dual-platform plugin with Claude Code metadata in
`.claude-plugin/plugin.json`, Codex metadata in `.codex-plugin/plugin.json`, and a repo-scoped Codex
marketplace in `.agents/plugins/marketplace.json`. Every prompt has a
matching **skill** in [`skills/`](skills/README.md) that takes the project (or, for `analyze-repo`,
the repository) as user input. Each skill is a thin wrapper around its canonical `*.prompt.md`, so
the prompts remain the single source of truth.

Claude Code uses slash-style namespaced invocations such as
`/portfolio-prompts:resume-session calculator-screenplay-bdd`. Codex uses `$` skill mentions:

```text
Use $portfolio-prompts:resume-session for calculator-screenplay-bdd.
Use $portfolio-prompts:triage-review-findings for calculator-screenplay-bdd with REVIEW=<path>.
Use $portfolio-prompts:write-project-in-depth-report for calculator-screenplay-bdd.
Use $portfolio-prompts:analyze-repo to analyse <repo-url-or-path> at standard depth.
```

`onboard-project` takes a prospective, unregistered project; `analyze-repo` is the zero-config
pilot (any repo, no registry). High-impact skills use platform-specific invocation policy plus
workflow confirmation gates. See [`skills/README.md`](skills/README.md) for installation,
invocation policy, and path-resolution details.

## Licence

This repository is licensed under the [MIT Licence](LICENSE) — © 2026 Gary Brooks.

**Scope — this repository only.** The licence covers the prompts, `project-layout.md`,
`registry.yml`, the `skills/` wrappers, and the tooling under `tools/`. The portfolio projects
these prompts operate on are **separate repositories under their own, differing licences** (MIT,
Apache-2.0, ISC and GPL-3.0 are all in use across them). Nothing here grants any right over them —
check a project's own `LICENSE` before reusing its code.
