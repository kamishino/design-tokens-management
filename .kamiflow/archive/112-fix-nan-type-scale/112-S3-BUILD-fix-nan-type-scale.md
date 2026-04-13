# 🔨 BUILD: Fix NaN Type Scale Display

**ID:** 112
**Type:** BUILD
**Slug:** fix-nan-type-scale
**Status:** DRAFT
**Parent SPEC:** [112-S2-SPEC-fix-nan-type-scale.md](./112-S2-SPEC-fix-nan-type-scale.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target File:** `src/components/playground/FloatingLab.tsx`
- **Anchor Point:** `const baseSize = Number(getEffectiveValue`
- **Current Logic:** Uses `Number()` constructor which fails on units.

## 2. Task List 📋

- [ ] **Task 1: Update Parsing Logic**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:** Replace `Number(...)` with `parseFloat(...)`.
  - **Verification:** Ensure it handles both "16" and "16px".

- [ ] **Task 2: Validation**
  - **Action:** Reload Studio and verify Inspector shows numbers.

---

**Next:** Execution.
