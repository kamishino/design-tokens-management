# 🌉 HANDOFF: Precision Color Picker (Pro Lab)

**ID:** 101
**Type:** HANDOFF
**Slug:** precision-color-picker
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Refactor `StudioColorPicker.tsx` to provide high-precision manual controls (HEX Input, HSL Sliders, Oklch Sliders) and remove Smart Suggestions.

## 2. Context Package 📦
- **S1-IDEA:** [101-S1-IDEA-precision-color-picker.md](./101-S1-IDEA-precision-color-picker.md)
- **S2-SPEC:** [101-S2-SPEC-precision-color-picker.md](./101-S2-SPEC-precision-color-picker.md)
- **S3-BUILD:** [101-S3-BUILD-precision-color-picker.md](./101-S3-BUILD-precision-color-picker.md)

## 3. Constraints 🔒
- **Strict ESM:** Use `import type` for interfaces.
- **Real-time:** Updates must be immediate as the user types/slides.
- **Max File Size:** Keep the component under 300 lines (if it gets too big, extract internal sub-components).

## 4. Implementation Checklist 🔨

1.  **Refactor Imports**: Remove `useColorWorker`.
2.  **State Cleanup**: Remove `suggestions` and `useEffect` related to it.
3.  **Header**: 
    - Replace `TechValue` for HEX with an `Input`.
    - Add `onInput` / `onChange` handler for HEX.
4.  **Tabs**:
    - **HSL**: 3 Sliders (Hue, Saturation, Lightness).
    - **Oklch**: 3 Sliders (L, C, H).
    - **Swatches**: Existing swatch logic.
5.  **Validation**: Use `npm run lint` and `npm test` after changes.

---

**Execution starts now.**
