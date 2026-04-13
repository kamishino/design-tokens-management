# 🔨 BUILD: Precision Color Picker (Pro Lab)

**ID:** 101
**Type:** BUILD
**Slug:** precision-color-picker
**Status:** DRAFT
**Parent SPEC:** [101-S2-SPEC-precision-color-picker.md](./101-S2-SPEC-precision-color-picker.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/panels/StudioColorPicker.tsx`
- **Side Effects:** 
    - Removing `useColorWorker` might leave unused code in the component or file.
- **Pre-Task Verification:** 
    - [ ] Check if `Slider` supports `step` properly for OKLCH.
    - [ ] Verify `coords.hsl` structure from `useColorSync`.

## 2. Task List 📋

### Phase 1: Header & State Refactor
- [ ] **Task 1.1: Cleanup Logic.** Remove `suggestions`, `suggestSwatches`, and `useColorWorker`.
- [ ] **Task 1.2: Refactor Header.** 
    - Replace static HEX display with an `Input`.
    - Implement real-time HEX validation logic.

### Phase 2: Tabbed Controls
- [ ] **Task 2.1: Implement HSL Tab.**
    - Add 3 sliders for H, S, L.
    - Bind to `updateFromHSL`.
- [ ] **Task 2.2: Implement Oklch Tab.**
    - Add 3 sliders for L, C, H.
    - Bind to `updateFromOklch`.
- [ ] **Task 2.3: Re-implement Swatches Tab.**
    - Ensure recent colors and base tokens are still functional.

### Phase 3: Visual Polish
- [ ] **Task 3.1: Add Slider Track Styling.**
    - Apply gradients to HSL/Oklch sliders where appropriate.
- [ ] **Task 3.2: Error States.**
    - Show red border on HEX input if invalid.

## 3. Detailed Execution Plan

1.  Open `StudioColorPicker.tsx`.
2.  Delete lines related to `suggestions` and `useColorWorker`.
3.  Update the return JSX structure:
    - `Tabs.List`: `HSL`, `Oklch`, `Swatches`.
    - Update `handleHexInput` to handle real-time sync.

---

**Next:** Execution.
