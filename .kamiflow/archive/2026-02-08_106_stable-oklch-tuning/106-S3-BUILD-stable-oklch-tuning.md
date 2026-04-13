# 🔨 BUILD: Stable Oklch Tuning & Precision Fidelity

**ID:** 106
**Type:** BUILD
**Slug:** stable-oklch-tuning
**Status:** DRAFT
**Parent SPEC:** [106-S2-SPEC-stable-oklch-tuning.md](./106-S2-SPEC-stable-oklch-tuning.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/hooks/useColorSync.ts`
    - `src/components/playground/panels/StudioColorPicker.tsx`
- **Side Effects:** Better performance by reducing unnecessary coordinate recalculations during rapid slider movement.

## 2. Task List 📋

### Phase 1: Hook Refactor (`src/hooks/useColorSync.ts`)
- [ ] **Task 1.1: Break the conversion loop.**
    - Add `lastOutput` ref to track values sent to parent.
    - Modify the sync logic to compare `initialColor` against `lastOutput.current`.
    - Update `updateFromX` functions to set `lastOutput.current`.

### Phase 2: UI Fidelity (`src/components/playground/panels/StudioColorPicker.tsx`)
- [ ] **Task 2.1: Precise Formatting.**
    - Update Oklch L, C, H displays with requested decimal precision.
- [ ] **Task 2.2: Dynamic S/C Sliders.**
    - Implement `hslSatGradient` using current H and L.
    - Implement `oklchChromaGradient` using current L and H (range 0-0.5).

### Phase 3: Validation
- [ ] **Task 3.1: Stability Test.** Verify L-slider doesn't move C/H.
- [ ] **Task 3.2: Precision Check.** Confirm 3-digit Chroma.

---

**Next:** Execution.
