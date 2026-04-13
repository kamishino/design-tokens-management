# 🔨 BUILD: Typography Master (Live Scale Engine)

**ID:** 110
**Type:** BUILD
**Slug:** typography-live-engine
**Status:** DRAFT
**Parent SPEC:** [110-S2-SPEC-typography-live-engine.md](./110-S2-SPEC-typography-live-engine.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/hooks/usePersistentPlayground.ts`
    - `src/components/playground/panels/TypeScaleSelector.tsx`
    - `src/components/playground/FloatingLab.tsx`
- **Current State:**
    - `usePersistentPlayground` only injects direct overrides.
    - `TypeScaleSelector` has a `STEPS` constant used for local preview only.

## 2. Task List 📋

### Phase 1: The Engine (`src/hooks/usePersistentPlayground.ts`)
- [ ] **Task 1.1: Implement Scale Calculation.**
    - Inside the CSS injection `useEffect`, calculate the 11 steps if either ratio or root size exists in overrides or defaults.
    - Format names like `--fontSizeScaleMinus2`, `--fontSizeScale0`, etc.
    - Append these rules to the generated CSS.

### Phase 2: The Selector UI (`src/components/playground/panels/TypeScaleSelector.tsx`)
- [ ] **Task 2.1: Title Case Helper.**
    - Add a function to convert kebab-case to Title Case.
- [ ] **Task 2.2: Add Base Size Slider.**
    - Import `PrecisionSlider`.
    - Implement control for 12-18px range.
- [ ] **Task 2.3: Remove Visual Hierarchy.**
    - Delete the `Aa` preview `Box`.

### Phase 3: Integration (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 3.1: State Wiring.**
    - Extract `baseSize` from overrides.
    - Pass props to `TypeScaleSelector`.

### Phase 4: Validation
- [ ] **Task 4.1: Visual Test.** Ensure H1 and Body change appropriately.
- [ ] **Task 4.2: Audit.** Run `npm run lint`.

---

**Next:** Execution.
