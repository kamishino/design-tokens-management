# 🔨 BUILD PLAN: UI Refinement - Floating Overlays & Component Standardization

**ID:** 027
**Type:** BUILD
**Slug:** ui-refinement-floating-overlays
**Parent:** 027-S2-SPEC-ui-refinement-floating-overlays.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/explorer/IdeMenuButton.tsx`: Current menu implementation.
    - `src/components/TokenViewer.tsx`: Header and main selects.
    - `src/components/studio/StudioView.tsx`: Template select.
    - `src/components/playground/panels/TypeScaleSelector.tsx`: Scale select.
    - `src/components/explorer/SettingsModal.tsx`: Settings select.
    - `src/components/docs/DocsPortal.tsx`: Docs select.
- **Dependencies:** All Chakra snippets are ready.
- **Risks:** The `fixed` strategy requires the parent `Root` to have the correct `positioning` prop.

## 1. Stabilization Phase (IDE Menu) 🔧

- [ ] **Task 1.1: Fix IDE Menu Trigger Shift**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** 
    - Remove `ml="-1px"` from the `IconButton`.
    - Ensure the `HStack` container is stable.
    - Use `positioning={{ strategy: "fixed", placement: "bottom-end" }}`.
  - **Verification:** Menu opens with zero movement of the trigger button.

## 2. Floating Strategy Phase (Global) 🎨

- [ ] **Task 2.1: Update all SelectRoot positioning**
  - **Files:** `TokenViewer.tsx`, `StudioView.tsx`, `TypeScaleSelector.tsx`, `SettingsModal.tsx`, `DocsPortal.tsx`.
  - **Action:** Add `positioning={{ strategy: "fixed" }}` to every `SelectRoot`.
  - **Verification:** Dropdowns float correctly without affecting container heights.

## 3. Final Verification ✅

- [ ] **Task 3.1: Visual Audit**
  - **Action:** Open every menu and select in the app.
  - **Verification:** All overlays are truly floating and layout is rock-solid.

- [ ] **Task 3.2: Production Build**
  - **Action:** `npm run build`.
  - **Verification:** Zero TS or build errors.
