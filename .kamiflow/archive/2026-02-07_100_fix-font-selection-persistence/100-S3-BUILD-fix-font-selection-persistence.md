# 🔨 BUILD: Strict Font Selection Logic

**ID:** 100
**Type:** BUILD
**Slug:** fix-font-selection-persistence
**Status:** DRAFT
**Parent SPEC:** [100-S2-SPEC-fix-font-selection-persistence.md](./100-S2-SPEC-fix-font-selection-persistence.md)

---

## 1. Task List 📋

### Phase 1: Implementation
- [ ] **Task 1.1: Refactor `FontExplorer.tsx`.**
    - Add `getPrimaryName` helper inside `useMemo`.
    - Update `isSelected` calculation in both "Recently Used" and "All Fonts" sections.

### Phase 2: Validation
- [ ] **Task 2.1: Verify fix.** Test multi-selection behavior.
- [ ] **Task 2.2: Run lint.**

---

**Next:** Execution.
