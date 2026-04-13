# 📋 SPEC: High-Fidelity Precision Sliders (Scientific Grade)

**ID:** 105
**Type:** SPEC
**Slug:** precision-slider-fidelity
**Status:** DRAFT
**Parent IDEA:** [105-S1-IDEA-precision-slider-fidelity.md](./105-S1-IDEA-precision-slider-fidelity.md)

---

## 1. Objective 🎯
Implement dynamic, reactive track styling and high-resolution numeric formatting for the Color Lab's sliders.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Formatting Rules
| Axis | Model | Display Format | Implementation |
| :--- | :--- | :--- | :--- |
| **L** | Oklch | `{val * 100}%` | `(l * 100).toFixed(0)` |
| **C** | Oklch | `0.000` | `c.toFixed(3)` |
| **H** | Oklch | `0.0` | `h.toFixed(1)` |
| **S/L**| HSL | `0%` | `Math.round(val)` |

### 2.2 Dynamic Gradient Math
- **HSL Hue:** 7 stops (H: 0, 60...360) using current S and L.
- **HSL Saturation:** 2 stops: `hsl(currentH, 0%, currentL)` -> `hsl(currentH, 100%, currentL)`.
- **Oklch Hue:** 7 stops (H: 0, 60...360) using current L and C.
- **Oklch Chroma:** 2 stops: `oklch(currentL, 0, currentH)` -> `oklch(currentL, 0.5, currentH)`.

## 3. Acceptance Criteria ✅
- [ ] `PrecisionSlider` accepts a custom `displayValue` string.
- [ ] All 6 sliders in `StudioColorPicker` have reactive `trackBg` colors.
- [ ] Oklch values use the specific decimal rules requested.
- [ ] Gradients are fully opaque.

## 4. Implementation Details 🏗️

### 4.1 Component Update
Modify `PrecisionSlider.tsx` to use `displayValue || value[0]` in the label area.

### 4.2 Gradient Helpers
Create local helpers in `StudioColorPicker.tsx` to generate the CSS strings:
```typescript
const getOklchHueGradient = (l: number, c: number) => {
  const stops = [0, 60, 120, 180, 240, 300, 360].map(h => oklchToHex(l, c, h));
  return `linear-gradient(to right, ${stops.join(', ')})`;
};
```

## 5. Edge Cases 🚩
- **Chroma 0**: If Chroma is 0, the Hue rainbow will appear as a solid gray line (physically correct).
- **Lightness 0/1**: If Lightness is min/max, all tracks will appear black or white (physically correct).

---

**Next:** Generate S3-BUILD.
