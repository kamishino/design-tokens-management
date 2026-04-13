# 🔨 BUILD: High-Fidelity Precision Sliders (Scientific Grade)

**ID:** 105
**Type:** BUILD
**Slug:** precision-slider-fidelity
**Status:** DRAFT
**Parent SPEC:** [105-S2-SPEC-precision-slider-fidelity.md](./105-S2-SPEC-precision-slider-fidelity.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/ui/precision-slider.tsx`
    - `src/components/playground/panels/StudioColorPicker.tsx`
- **Side Effects:** Increased rerenders in the Color Picker due to dynamic string generation (mitigated by memoization if needed).

## 2. Task List 📋

### Phase 1: Component Enhancement
- [ ] **Task 1.1: Add `displayValue` to `PrecisionSlider.tsx`.**
    - Update interface.
    - Update JSX to show `displayValue` instead of raw `value[0]`.

### Phase 2: Dynamic Gradients (`StudioColorPicker.tsx`)
- [ ] **Task 2.1: Implement Gradient Helpers.**
    - HSL Hue (Dynamic).
    - HSL Saturation (Dynamic).
    - Oklch Hue (Dynamic).
    - Oklch Chroma (Dynamic, max 0.5).
- [ ] **Task 2.2: Apply Formatting Logic.**
    - L: `(val * 100).toFixed(0) + '%'`
    - C: `val.toFixed(3)`
    - H: `val.toFixed(1)`

### Phase 3: Validation
- [ ] **Task 3.1: Verify slider responsiveness.**
- [ ] **Task 3.2: Regression tests.**

---

**Next:** Execution.
