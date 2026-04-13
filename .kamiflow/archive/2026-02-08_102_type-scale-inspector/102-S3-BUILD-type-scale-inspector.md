# 🔨 BUILD: Type Scale Inspector (Pro)

**ID:** 102
**Type:** BUILD
**Slug:** type-scale-inspector
**Status:** DRAFT
**Parent SPEC:** [102-S2-SPEC-type-scale-inspector.md](./102-S2-SPEC-type-scale-inspector.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/panels/TypeScaleSelector.tsx`
    - `src/components/playground/FloatingLab.tsx`
- **Current State:**
    - `TypeScaleSelector` is a simple `VStack` with a `Select`.
    - `FloatingLab` renders it directly in the bar.

## 2. Task List 📋

### Phase 1: The Inspector Panel (`src/components/playground/panels/TypeScaleSelector.tsx`)
- [ ] **Task 1.1: Internal UI Refactor.** 
    - Keep the `Select` logic but put it at the top of a new `VStack`.
    - Add a "Visual Preview" section below the select.
- [ ] **Task 1.2: Math & Table.**
    - Implement the calculation loop.
    - Render a compact `Table` with PX/REM values.
- [ ] **Task 1.3: Visual Polish.**
    - Add step labels (e.g., "H1", "Body", "Caption").

### Phase 2: The Studio Integration (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 2.1: Trigger Update.** 
    - Change the Typography group to use a `Popover`.
    - Update trigger button to show the ratio number.
- [ ] **Task 2.2: Popover Wiring.**
    - Move `TypeScaleSelector` into `Popover.Content`.

### Phase 3: Validation
- [ ] **Task 3.1: Visual Audit.** Verify calculations and layout.
- [ ] **Task 3.2: Regression.** Run `npm run lint`.

---

**Next:** Execution.
