# 🔨 BUILD: High-Fidelity Studio Theming

**ID:** 093
**Type:** BUILD
**Slug:** high-fidelity-studio-theming
**Status:** DRAFT
**Parent SPEC:** [093-S2-SPEC-high-fidelity-studio-theming.md](./093-S2-SPEC-high-fidelity-studio-theming.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/studio/templates/LandingPage.tsx`
    - `src/components/studio/templates/Dashboard.tsx`
    - `src/components/studio/templates/ProductDetail.tsx`
- **Current State:**
    - `LandingPage`: Uses `var(--brandPrimary)` but hardcoded `gray.800` for text.
    - `Dashboard`: Uses `var(--brandPrimary)` for circles but hardcoded `gray.50` for main bg.
    - `ProductDetail`: Uses `var(--brandPrimary)` for price but hardcoded `red.500` for special badge.

## 2. Task List 📋

### Phase 1: ProductDetail Instrumentation
- [ ] **Task 1.1: Map Text & BG.** Set root Box `bg="var(--bgCanvas)"` and `color="var(--textPrimary)"`.
- [ ] **Task 1.2: Map Accent.** Change "SPECIAL EDITION" badge and Price text to `var(--brandAccent)`.
- [ ] **Task 1.3: Map Secondary.** Use `var(--brandSecondary)` for size selector borders.

### Phase 2: Dashboard Instrumentation
- [ ] **Task 2.1: Map Text & BG.** Set root Box `bg="var(--bgCanvas)"`. Ensure headers use `var(--textPrimary)`.
- [ ] **Task 2.2: Map Secondary.** Map sidebar/table borders to `var(--brandSecondary)`.
- [ ] **Task 2.3: Map Accent.** Use `var(--brandAccent)` for positive trend badges.

### Phase 3: LandingPage Instrumentation
- [ ] **Task 3.1: Map Text & BG.** Hero section use `var(--bgCanvas)`. Headlines use `var(--textPrimary)`.
- [ ] **Task 3.2: Map Secondary.** Outlined buttons use `var(--brandSecondary)`.
- [ ] **Task 3.3: Map Accent.** Tagline badges use `var(--brandAccent)`.

### Phase 4: Validation
- [ ] **Task 4.1: Run Lint & Test.**
- [ ] **Task 4.2: Visual Regression Check.** Confirm variable reactivity in Studio.

## 3. Detailed Execution Steps

### Step 1.1: ProductDetail Root
```tsx
<Box bg="var(--bgCanvas)" minH="100vh" py={12} fontFamily="var(--fontFamilyBase)" color="var(--textPrimary)">
```

---

**Next:** Generate S4-HANDOFF.
