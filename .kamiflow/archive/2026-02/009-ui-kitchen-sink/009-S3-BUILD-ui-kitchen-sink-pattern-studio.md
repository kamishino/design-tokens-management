# 🔨 BUILD PLAN: UI Kitchen Sink (The Pattern Studio)

**ID:** 009
**Type:** BUILD
**Slug:** ui-kitchen-sink-pattern-studio
**Parent:** 009-S2-SPEC-ui-kitchen-sink-pattern-studio.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/App.tsx`: Currently only renders `TokenViewer`. Needs refactor for routing/state-based view switching.
    - `src/components/TokenViewer.tsx`: Management UI.
    - `src/components/playground/FloatingLab.tsx`: Interactive controller.
- **Dependencies:** All necessary Chakra UI v3 components are available.
- **Risks:** Creating full-page templates can lead to excessive code in a single file. Mitigation: Break sections into sub-components.

## 1. View Architecture Phase 🏗️

- [ ] **Task 1.1: Create Studio Folder Structure**
  - **Action:** Create `src/components/studio/` and `src/components/studio/templates/`.
  - **Verification:** Directories are created.

- [ ] **Task 1.2: Refactor App Root**
  - **File:** `src/App.tsx`
  - **Logic:** Implement `ViewMode` state and conditional rendering between `TokenViewer` and `StudioView`.
  - **Verification:** A button in the header toggles between the two views.

## 2. Template Development Phase 🎨

- [ ] **Task 2.1: Build SaaS Landing Template**
  - **File:** `src/components/studio/templates/LandingPage.tsx`
  - **Sections:** Hero, FeatureGrid, Footer.
  - **Logic:** Use variables like `--brandPrimary`, `--fontFamilyBase`.
  - **Verification:** Page renders correctly with placeholder content.

- [ ] **Task 2.2: Build Admin Dashboard Template**
  - **File:** `src/components/studio/templates/Dashboard.tsx`
  - **Sections:** Sidebar, StatsCards, DataTable.
  - **Logic:** Use layout variables like `--gridGutterDesktop`.
  - **Verification:** Dashboard layout is responsive and theme-reactive.

- [ ] **Task 2.3: State Gallery Section**
  - **File:** `src/components/studio/templates/shared/StateGallery.tsx`
  - **Action:** Create a reusable section showing buttons (Primary, Secondary, Ghost) in all states (Hover, Disabled, Loading).
  - **Verification:** Visible in both templates.

## 3. Studio UI & Integration Phase 🧩

- [ ] **Task 3.1: Implement Studio Container**
  - **File:** `src/components/studio/StudioView.tsx`
  - **Logic:** 
    - Sticky top bar with Template Selector.
    - Scrollable main area for the active template.
    - Mount `FloatingLab` at the bottom.
  - **Verification:** Template selection changes the preview content.

- [ ] **Task 3.2: Universal Global Bar**
  - **Action:** Move `FloatingLab` call to `App.tsx` or ensure it persists across views.
  - **Verification:** Changes in "Explorer" view are preserved when entering "Studio" mode.

## 4. Verification Phase ✅

- [ ] **Task 4.1: Final Build & Lint**
  - **Action:** `npm run build`
  - **Verification:** No TS errors or build failures.

- [ ] **Task 4.2: Interaction Walkthrough**
  - **Action:** Enter Studio -> Select "Dashboard" -> Change Primary Color to Green -> Change Font to "Montserrat" -> Verify entire dashboard reflects changes.
  - **Verification:** Seamless designer experience.
