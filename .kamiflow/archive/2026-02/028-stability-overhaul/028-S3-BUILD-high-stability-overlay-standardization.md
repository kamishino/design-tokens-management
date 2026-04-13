# 🔨 BUILD PLAN: High-Stability Overlay Hub & Total Standardization

**ID:** 028
**Type:** BUILD
**Slug:** high-stability-overlay-standardization
**Parent:** 028-S2-SPEC-high-stability-overlay-standardization.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/explorer/IdeMenuButton.tsx`: Current flexbox-based action cluster.
    - `src/components/ui/menu.tsx` & `src/components/ui/select.tsx`: Source snippets.
    - `src/components/playground/panels/FontExplorer.tsx`: Uses native inputs.
- **Dependencies:** All Chakra v3 snippets are available.
- **Risks:** Creating wrappers might require updating many files. I will perform this refactor systematically to avoid breaking any references.

## 1. Infrastructure Phase (Wrappers) 🏗️

- [ ] **Task 1.1: Create AppMenu Wrapper**
  - **File:** `src/components/ui/AppMenu.tsx` (or just refactor `src/components/ui/menu.tsx` if preferred by user - user asked for a separate way, so I'll create a specialized version or a higher-level export).
  - **Action:** Create `AppMenuRoot` that forces `positioning={{ strategy: "fixed" }}`.
  - **Verification:** Using `AppMenuRoot` results in fixed positioning without extra props.

- [ ] **Task 1.2: Create AppSelect Wrapper**
  - **File:** `src/components/ui/AppSelect.tsx`
  - **Action:** Create `AppSelectRoot` that forces `positioning={{ strategy: "fixed" }}`.
  - **Verification:** Dropdowns are portalled and fixed.

## 2. Refactoring Phase (Layout) 🎨

- [ ] **Task 2.1: Harden IdeMenuButton Layout**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** 
    - Replace the outer `inline-flex` with a `grid` container.
    - Set columns to fixed widths (`28px 1px 24px`).
    - Use `AppMenuRoot` for the menu part.
  - **Verification:** No layout shift when clicking the arrow.

- [ ] **Task 2.2: Standardize Explorer Selects**
  - **Files:** `TokenViewer.tsx`, `SettingsModal.tsx`.
  - **Action:** Replace `SelectRoot` with `AppSelectRoot`.
  - **Verification:** UI remains functional and polished.

- [ ] **Task 2.3: Standardize Visualizer & Panel Selects**
  - **Files:** `StudioView.tsx`, `TypeScaleSelector.tsx`, `DocsPortal.tsx`.
  - **Action:** Replace `SelectRoot` with `AppSelectRoot`.
  - **Verification:** All app views are updated.

## 3. Final Standardization Phase ✨

- [ ] **Task 3.1: Clean Audit - FontExplorer**
  - **File:** `src/components/playground/panels/FontExplorer.tsx`
  - **Action:** Replace raw `<Input>` with Chakra `Input`.
  - **Verification:** Visual consistency achieved.

- [ ] **Task 3.2: Clean Audit - Dashboard Template**
  - **File:** `src/components/studio/templates/Dashboard.tsx`
  - **Action:** Replace custom `Badge` component with Chakra's built-in `Badge`.
  - **Verification:** Template uses project-wide standard components.

## 4. Final Verification ✅

- [ ] **Task 4.1: Production Build**
  - **Action:** `npm run build`.
  - **Verification:** Zero TS or build errors.

- [ ] **Task 4.2: Interaction Audit**
  - **Action:** Manual check of all dropdowns and menus for "flicker" and "jitter".
  - **Verification:** UX is rock-solid.
