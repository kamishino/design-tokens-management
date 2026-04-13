# 🔨 BUILD: Oklch Color Harmony Engine

**ID:** 107
**Type:** BUILD
**Slug:** oklch-harmony-engine
**Status:** DRAFT
**Parent SPEC:** [107-S2-SPEC-oklch-harmony-engine.md](./107-S2-SPEC-oklch-harmony-engine.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/panels/StudioColorPicker.tsx`
- **Current State:** 
    - Header has a small `8px` preview bar. We should increase this to `24px` or `32px` to accommodate the FAB.
- **Dependencies:** 
    - Ensure `LuDice5` is available in `react-icons/lu`.

## 2. Task List 📋

### Phase 1: The Harmony Engine
- [ ] **Task 1.1: Implement Logic.** 
    - Create an internal helper `generateHarmony(l, c, h, method, isVibrant)`.
    - Handle all 10 rotation methods.

### Phase 2: UI Integration (`StudioColorPicker.tsx`)
- [ ] **Task 2.1: Floating Button.** 
    - Increase color preview height.
    - Add `IconButton` with `LuDice5`.
- [ ] **Task 2.2: Harmony Popover.** 
    - Implement `Popover.Root` and `Popover.Content`.
    - Create the "Method Grid" and "Swatch Result" area.
- [ ] **Task 2.3: Interactivity.** 
    - Bind "Apply" to the main `handleColorChange`.

### Phase 3: Polish
- [ ] **Task 3.1: Visual Feedback.** Add hover effects to generated swatches.
- [ ] **Task 3.2: Regression.** Run `npm run lint`.

## 3. Detailed Execution Plan

1.  In `StudioColorPicker.tsx`:
    - Define the `HARMONY_METHODS` constant.
    - Implement the rotation math.
    - Refactor the header `Box` to be a `relative` container for the Dice FAB.

---

**Next:** Execution.
