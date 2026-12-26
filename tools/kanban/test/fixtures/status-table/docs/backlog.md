# Demo status-table backlog (fixture)

<!-- Covers: differing column layouts, a suffixed id, an escaped pipe, items listed twice,
     a detail-only item, and tables that are not item tables. -->

## Summary

| Status | Count |
|--------|-------|
| Open | 1 |
| In Progress | 1 |
| Resolved | 5 |
| **Total** | **7** |

| Area | Current state |
|---|---|
| ITEM-900 is mentioned here but is not an item | prose |

## Migration Items

| ID | Title | Stack(s) | Nature of Gap | Priority | Status | Decision Record |
|----|-------|----------|---------------|----------|--------|-----------------|
| MIG-01 | Adopt the baseline | All | Governance | High | Resolved | DR-001 |

## Review Items

| ID | Worklist | Title | Stack(s) | Review risk | Priority | Status | Decision Record |
|----|----------|-------|----------|-------------|----------|--------|-----------------|
| ITEM-001 | W-01 | Accept `a \| b` as input | Python | R1 | Medium | Open | None |
| ITEM-002 | W-02 | Split the loader | All | R2 | Low | In Progress | None |

## Active Item Details

### ITEM-002: Split the loader

**Priority:** Low
**Status:** In Progress

### ITEM-003: Decouple the console output

**Priority:** Medium
**Status:** Resolved 2026-05-19; delivered with MIG-01
**Stack(s):** TypeScript

## Resolved Items

| ID | Title | Stack(s) | Resolved | Notes |
|----|-------|----------|----------|-------|
| MIG-01 | Adopt the baseline | All | 2026-05-15 | DR-001 |
| ITEM-004-NEW | Centralise constants | TypeScript | 2026-05-14 | Done |
| ITEM-005 | Add a formatter | TypeScript | 2026-05-14 | Done |
| ITEM-006 | Write logs | All | 2026-05-14 | Done |

## Sprint Roadmap

| Sprint | Dates | Key Items | Status |
|--------|-------|-----------|--------|
| 1 | 2026-05-14 | MIG-01 | Completed 2026-05-19 |
