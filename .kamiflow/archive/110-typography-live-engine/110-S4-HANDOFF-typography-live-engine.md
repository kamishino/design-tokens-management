# Bridge: Typography Master (Live Scale Engine)

**Objective:** Implement Task 110 - Dynamic Typography Engine.

**Instructions:**
1. Update `usePersistentPlayground.ts` to dynamically calculate and inject `--fontSizeScaleX` variables into the `:root` style tag whenever ratio or base size changes.
2. Refactor `TypeScaleSelector.tsx`:
    - Remove "Visual Hierarchy" Aa stack.
    - Add a `PrecisionSlider` for Base Font Size (12-18px).
    - Convert Ratio names to Title Case.
3. Update `FloatingLab.tsx` to bind the new Base Size control.

**Calculation Logic:**
- Steps: -2 to 8.
- Base: `--fontSizeRoot` (default 16).
- Ratio: `--typographyConfigScaleRatio` (default 1.250).
- PX: Rounded to integer.
- REM: Precise decimal (PX / 16).

**Files:**
- `src/hooks/usePersistentPlayground.ts`
- `src/components/playground/panels/TypeScaleSelector.tsx`
- `src/components/playground/FloatingLab.tsx`
