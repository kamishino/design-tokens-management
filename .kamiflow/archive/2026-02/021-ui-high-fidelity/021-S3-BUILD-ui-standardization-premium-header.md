# 🔨 BUILD PLAN: UI Standardization & Premium Header

**ID:** 021
**Type:** BUILD
**Slug:** ui-standardization-premium-header
**Parent:** 021-S2-SPEC-ui-standardization-premium-header.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: Needs header refactor.
    - `src/components/visualizers/TypographyVisualizer.tsx`: Uses native table and range inputs.
    - `src/components/visualizers/GridLayoutVisualizer.tsx`: Uses native range inputs and checkboxes.
    - `src/components/explorer/IdeMenuButton.tsx`: Needs overlay strategy update.
- **Dependencies:** All Chakra snippets (`select`, `slider`, `switch`, `table`, `menu`) are available.
- **Risks:** The absolute positioning of fixed menus might require manual `zIndex` management.

## 1. Shell Phase (The Header) 🏗️

- [ ] **Task 1.1: Refactor TokenViewer Header**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Wrap the header in a `Box` with `position="sticky"`, `top={0}`, `zIndex={1000}`.
    - Style with `whiteAlpha.800`, `backdropFilter="blur(10px)"`.
  - **Verification:** Header remains visible and blurred when scrolling.

## 2. Component Migration Phase (Visualizers) 🎨

- [ ] **Task 2.1: Refactor Typography Visualizer**
  - **File:** `src/components/visualizers/TypographyVisualizer.tsx`
  - **Action:** 
    - Replace `<table>` with Chakra `Table.Root`.
    - Replace range inputs with Chakra `Slider`.
  - **Verification:** Component looks polished and interactive.

- [ ] **Task 2.2: Refactor Grid Visualizer**
  - **File:** `src/components/visualizers/GridLayoutVisualizer.tsx`
  - **Action:** 
    - Replace range inputs with Chakra `Slider`.
    - Replace checkbox with Chakra `Switch`.
  - **Verification:** Toggle interaction feels like a modern app.

## 3. Overlay Hardening Phase 🔧

- [ ] **Task 3.1: Stabilize Overlays**
  - **Files:** `IdeMenuButton.tsx`, `TokenViewer.tsx`.
  - **Action:** Add `positioning={{ strategy: "fixed" }}` to `MenuRoot` and `SelectRoot`.
  - **Verification:** Opening menus does not trigger parent layout shifts.

## 4. Final Polish ✅

- [ ] **Task 4.1: Clean Audit**
  - **Action:** Scan for any remaining `<input`, `<select`, `<button`, `<a`.
  - **Verification:** All are replaced by Chakra components.

- [ ] **Task 4.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** Zero TS or build errors.
