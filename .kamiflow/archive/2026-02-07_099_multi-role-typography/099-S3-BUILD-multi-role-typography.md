# 🔨 BUILD: Multi-Role Typography Studio

**ID:** 099
**Type:** BUILD
**Slug:** multi-role-typography
**Status:** DRAFT
**Parent SPEC:** [099-S2-SPEC-multi-role-typography.md](./099-S2-SPEC-multi-role-typography.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/FloatingLab.tsx`
    - `src/components/playground/panels/FontExplorer.tsx`
    - `src/components/studio/templates/LandingPage.tsx`
    - `src/components/studio/templates/Dashboard.tsx`
    - `src/components/studio/templates/ProductDetail.tsx`
- **Current State:**
    - `FloatingLab` only manages `--fontFamilyBase`.
    - Templates are tied to `--fontFamilyBase`.
    - `FontExplorer` is monolithic (single list).

## 2. Task List 📋

### Phase 1: Logic & State
- [ ] **Task 1.1: Refactor `FloatingLab.tsx` state.**
    - Expand `overrides` usage to include 3 font variables.
    - Update `handleFontSelect` to accept a role name.
    - Create a `getShortName(stack)` helper for the summary label.
- [ ] **Task 1.2: Refactor `FontExplorer.tsx` interface.**
    - Add `activeRole` state.
    - Render a role tab bar at the top.
    - Implement the "Code -> Mono" lock logic.

### Phase 2: Template Migration
- [ ] **Task 2.1: Instrument `LandingPage.tsx`.**
    - Headings -> `--fontFamilyHeading`
    - Body -> `--fontFamilyBody`
- [ ] **Task 2.2: Instrument `Dashboard.tsx`.**
    - Headers/Stats -> `--fontFamilyHeading`
    - Table content/IDs -> `--fontFamilyCode`
- [ ] **Task 2.3: Instrument `ProductDetail.tsx`.**
    - Main titles -> `--fontFamilyHeading`
    - Specs/Reviews -> `--fontFamilyBody`

### Phase 3: Validation
- [ ] **Task 3.1: Visual Verification.** Test all 3 combinations in Studio.
- [ ] **Task 3.2: Run Tests.** `npm test`.

## 3. Detailed Execution Steps

### Step 1.1: FloatingLab Trigger
```tsx
const getShortName = (stack: string) => stack.split(',')[0].replace(/['"]/g, '');
const summary = `${getShortName(heading)} + ${getShortName(body)} + ${getShortName(code)}`;
```

---

**Next:** Generate S4-HANDOFF.
