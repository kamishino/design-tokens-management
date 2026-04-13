# 🔨 BUILD PLAN: Floating Overlays & Component Standardization

**ID:** 020
**Type:** BUILD
**Slug:** floating-overlays-standardization
**Parent:** 020-S2-SPEC-floating-overlays-standardization.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/explorer/IdeMenuButton.tsx`: Current menu implementation.
    - `src/components/explorer/SettingsModal.tsx`: Current settings implementation.
    - `src/components/playground/panels/TypeScaleSelector.tsx`: Current scale implementation.
    - `src/components/playground/panels/StudioColorPicker.tsx`: Current picker implementation.
- **Dependencies:** Chakra v3 snippets are ready.
- **Risks:** The `Select` component in Chakra v3 is much more verbose than native select. I need to be careful with the `value` array binding.

## 1. Overlay Stabilization Phase 🔧

- [ ] **Task 1.1: Fix IDE Menu Floating**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** Update `MenuRoot` with `positioning={{ strategy: "fixed", placement: "bottom-end" }}`.
  - **Verification:** Menu floats without affecting accordion height.

## 2. Standardized Select Phase 🎨

- [ ] **Task 2.1: Refactor Settings Modal Select**
  - **File:** `src/components/explorer/SettingsModal.tsx`
  - **Action:** Replace `NativeSelectRoot` with `SelectRoot`. Create a collection for IDEs.
  - **Verification:** IDE selection looks and works correctly.

- [ ] **Task 2.2: Refactor Type Scale Select**
  - **File:** `src/components/playground/panels/TypeScaleSelector.tsx`
  - **Action:** Replace native `<select>` with `SelectRoot`. Create a collection for scales.
  - **Verification:** Scale selection updates token overrides.

## 3. Input & Interaction Phase ✨

- [ ] **Task 3.1: Refactor Color Picker Inputs**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** 
    - Replace `<input>` (Search) with Chakra `Input`.
    - Replace `<input type="range">` with Chakra `Slider`.
  - **Verification:** Visual consistency achieved in the picker panel.

## 4. Final Verification ✅

- [ ] **Task 4.1: Layout Audit**
  - **Action:** Open every dropdown and menu in the app.
  - **Verification:** Zero layout shifts or overflow issues.

- [ ] **Task 4.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** No TS errors.
