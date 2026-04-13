# Bridge: Fix NaN Type Scale Display

**Objective:** Fix "NaNpx" error in Type Scale Inspector.

**Instructions:**
1. Open `src/components/playground/FloatingLab.tsx`.
2. Locate the line: `const baseSize = Number(getEffectiveValue('--fontSizeRoot', 'font.size.root', 16));`
3. Change `Number(...)` to `parseFloat(...)`.

**Rationale:**
`getEffectiveValue` returns "16px" (string with unit) when an override is set. `Number("16px")` results in `NaN`. `parseFloat("16px")` correctly returns `16`.
