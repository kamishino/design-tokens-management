# Bridge: High-Fidelity Precision Sliders (Scientific Grade)

**Objective:** Implement Task 105 - High-Fidelity Precision Sliders.

**Instructions:**
1. Update `PrecisionSlider.tsx` to support a `displayValue` string prop.
2. In `StudioColorPicker.tsx`, implement dynamic gradient generators for all sliders.
3. Apply specific rounding rules: Oklch L (%), C (3-digit float), H (1-digit float).
4. Chroma gradient should go from 0 to 0.5.

**Files:**
- `src/components/ui/precision-slider.tsx`
- `src/components/playground/panels/StudioColorPicker.tsx`

**Constraints:**
- Hue rainbows must react to current Lightness/Chroma.
- Saturation/Chroma must react to current Hue/Lightness.
- Gradients must be opaque.
