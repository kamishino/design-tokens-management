# 📋 SPEC: Precision Color Sliders (Pro Lab)

**ID:** 104
**Type:** SPEC
**Slug:** precision-slider-upgrade
**Status:** DRAFT
**Parent IDEA:** [104-S1-IDEA-precision-slider-upgrade.md](./104-S1-IDEA-precision-slider-upgrade.md)

---

## 1. Objective 🎯
Design and implement a specialized `PrecisionSlider` component for the Color Lab that prioritizes gradient visibility and minimalist aesthetics.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Component Props
```typescript
interface PrecisionSliderProps extends ChakraSlider.RootProps {
  label?: string;
  value: number;
  unit?: string;
  bg?: string; // Gradient background
  onValueChange: (val: number) => void;
}
```

### 2.2 Styling Contract
- **Track Height:** 6px (Sleek).
- **Thumb Size:** 12px x 12px (Precise).
- **Range:** `background: transparent !important`.
- **Thumb Style:** White background, 1px solid `gray.300`, `boxShadow="sm"`.

## 3. Acceptance Criteria ✅
- [ ] The "fill" part of the slider is invisible.
- [ ] The track background (gradient) is visible across the entire width.
- [ ] The thumb is smaller than the standard Chakra slider thumb.
- [ ] Real-time updates remain functional.

## 4. Implementation Strategy 🏗️
- **Phase 1: Component Authoring**: Create `precision-slider.tsx` in `src/components/ui/`.
- **Phase 2: Lab Integration**: Swap the component in `StudioColorPicker.tsx`.
- **Phase 3: Visual Polish**: Ensure hover states on the thumb are subtle.

## 5. Edge Cases 🚩
- **Touch Targets**: Ensure the thumb is still easy to grab on mobile/tablets despite being smaller (handled by Chakra's `Slider.Control` hit area).
- **Invalid Gradients**: Fallback to a subtle gray track if no `bg` prop is provided.

---

**Next:** Generate S3-BUILD.
