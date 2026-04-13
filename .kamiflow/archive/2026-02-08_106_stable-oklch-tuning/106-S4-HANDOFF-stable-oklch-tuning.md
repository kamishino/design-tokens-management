# Bridge: Stable Oklch Tuning & Precision Fidelity

**Objective:** Implement Task 106 - Stable Oklch Tuning.

**Instructions:**
1. Refactor `useColorSync.ts` to use a `ref` to track the last generated HEX. This prevents the "clamping loop" that causes sliders to jump.
2. In `StudioColorPicker.tsx`, apply technical formatting: L (%), C (3-digits), H (1-digit).
3. Ensure HSL Saturation and Oklch Chroma tracks have dynamic gradients.

**Files:**
- `src/hooks/useColorSync.ts`
- `src/components/playground/panels/StudioColorPicker.tsx`

**Constraints:**
- Do NOT round coordinates inside `useColorSync` logic; only round for display.
- Maintain strict type safety.
