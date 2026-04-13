# 🔨 BUILD PLAN: High-Fidelity UI Standardization

**ID:** 021
**Type:** BUILD
**Slug:** high-fidelity-ui-standardization
**Parent:** 021-S2-SPEC-high-fidelity-ui-standardization.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: Basic header.
    - `src/components/explorer/SettingsModal.tsx`: Uses `NativeSelect`.
    - `src/components/playground/panels/TypeScaleSelector.tsx`: Uses native `<select>`.
    - `src/components/playground/panels/StudioColorPicker.tsx`: Uses native range input.
- **Dependencies:** All snippets available.
- **Risks:** The `Select` component in Chakra v3 is much more verbose. I'll need to define collections carefully.

## 1. Structural Refactor Phase 🏗️

- [ ] **Task 1.1: Implement Sticky Header**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Wrap header content in a `Box` with `position="sticky"`, `top={0}`, `zIndex={1000}`.
    - Add `bg="whiteAlpha.800"` and `backdropFilter="blur(10px)"`.
    - Add `borderBottom="1px solid"` with subtle color.
  - **Verification:** Header sticks to top on scroll.

- [ ] **Task 1.2: Standardize Project Select**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Replace native project target dropdown with Chakra `Select`.
  - **Verification:** Dropdown works and looks consistent.

## 2. Component Migration Phase 🎨

- [ ] **Task 2.1: Refactor Settings Modal**
  - **File:** `src/components/explorer/SettingsModal.tsx`
  - **Action:** Replace `NativeSelect` with Chakra `Select`.
  - **Verification:** IDE selection uses Popover style.

- [ ] **Task 2.2: Refactor Type Scale Selector**
  - **File:** `src/components/playground/panels/TypeScaleSelector.tsx`
  - **Action:** Replace native `<select>` with Chakra `Select`.
  - **Verification:** Playground dropdown is polished.

- [ ] **Task 2.3: Standardize Sliders & Inputs**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** 
    - Replace range input with Chakra `Slider`.
    - Replace raw search `<input>` with Chakra `Input`.
  - **Verification:** Visual consistency achieved.

## 3. Overlay Optimization Phase 🔧

- [ ] **Task 3.1: Fix Menu Floating**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** Ensure `MenuRoot` uses `positioning={{ strategy: "fixed" }}`.
  - **Verification:** No layout jitter inside accordions.

- [ ] **Task 3.2: Standardize all other overlays**
  - **Action:** Check `select.tsx` and `menu.tsx` usage for `strategy: "fixed"`.
  - **Verification:** All popovers break out of containers.

## 4. Final Verification ✅

- [ ] **Task 4.1: Responsive Audit**
  - **Action:** Test on mobile/tablet viewports.
  - **Verification:** Header and components adapt correctly.

- [ ] **Task 4.2: Build & Type Check**
  - **Action:** `npm run build`.
  - **Verification:** No TS or build errors.
