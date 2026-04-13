# 📋 SPEC: Typography Master (Live Scale Engine)

**ID:** 110
**Type:** SPEC
**Slug:** typography-live-engine
**Status:** DRAFT
**Parent IDEA:** [110-S1-IDEA-typography-live-engine.md](./110-S1-IDEA-typography-live-engine.md)

---

## 1. Objective 🎯
Implement a dynamic typography scale engine that calculates and injects a full 11-step scale based on user-controlled base size and ratio.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Derived Variables Mapping
Whenever overrides change, the engine will compute:
- `base = overrides['--fontSizeRoot'] || 16`
- `ratio = overrides['--typographyConfigScaleRatio'] || 1.250`
- **For steps -2 to 8**:
    - `px = Math.round(base * Math.pow(ratio, step))`
    - `rem = (base * Math.pow(ratio, step)) / 16` (Precise decimals)
    - **Inject**: `--fontSizeScale[StepName]: [px]px` (e.g. `--fontSizeScaleMinus2`)

### 2.2 UI Prop Extension
`TypeScaleSelector` will now handle:
- `activeRatio: number`
- `baseSize: number`
- `onBaseSizeChange: (val: number) => void`

## 3. Acceptance Criteria ✅
- [ ] `usePersistentPlayground` calculates the full scale in its `useEffect`.
- [ ] `TypeScaleSelector` has a slider for Base Size (12-18px).
- [ ] All kebab-case ratio names (e.g., `minor-second`) are displayed as Title Case (e.g., `Minor Second`).
- [ ] Example templates (Landing, Dashboard) respond immediately to these changes.

## 4. Implementation Strategy 🏗️
- **Phase 1: Engine Logic**: Update `usePersistentPlayground.ts` to support derived CSS variable injection.
- **Phase 2: UI Overhaul**: Refactor `TypeScaleSelector.tsx` to remove the Aa hierarchy and add the Base Size slider.
- **Phase 3: Integration**: Update `FloatingLab.tsx` to pass the base size state.

---

**Next:** Generate S3-BUILD.
