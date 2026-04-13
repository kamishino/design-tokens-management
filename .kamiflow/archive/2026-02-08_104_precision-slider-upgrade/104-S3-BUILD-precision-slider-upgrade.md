# 🔨 BUILD: Precision Color Sliders (Pro Lab)

**ID:** 104
**Type:** BUILD
**Slug:** precision-slider-upgrade
**Status:** DRAFT
**Parent SPEC:** [104-S2-SPEC-precision-slider-upgrade.md](./104-S2-SPEC-precision-slider-upgrade.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/ui/precision-slider.tsx` (New)
    - `src/components/playground/panels/StudioColorPicker.tsx`
- **Current State:**
    - `StudioColorPicker` uses an internal `SliderControl` helper.
- **Pre-Task Verification:** 
    - [ ] Confirm Chakra UI `Slider.Range` can be easily hidden via CSS.

## 2. Task List 📋

### Phase 1: The Precision Component
- [ ] **Task 1.1: Create `src/components/ui/precision-slider.tsx`.**
    - Implement the minimalist root, track, and thumb.
    - Set Range background to `transparent`.
- [ ] **Task 1.2: Export component.**

### Phase 2: Lab Integration
- [ ] **Task 2.1: Update `StudioColorPicker.tsx`.**
    - Import `PrecisionSlider`.
    - Replace the internal `SliderControl` with a cleaner version using the new component.
- [ ] **Task 2.2: Remove old Slider import.**

### Phase 3: Validation
- [ ] **Task 3.1: Visual Verification.** Check transparency and thumb size.
- [ ] **Task 3.2: Lint & Test.**

## 3. Detailed Execution Plan

1.  New File: `src/components/ui/precision-slider.tsx`.
2.  Update `src/components/playground/panels/StudioColorPicker.tsx`.
3.  Test real-time HSL/Oklch updates.

---

**Next:** Execution.
