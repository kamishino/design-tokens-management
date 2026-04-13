# 🔨 BUILD: On-Demand Floating Lab Visibility

**ID:** 057
**Type:** BUILD
**Slug:** on-demand-floating-lab
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Global State Lift
- [ ] **Task 1.1:** Update `src/App.tsx`.
  - **Action:** Add `showLab` state with local storage persistence.
  - **Action:** Define `isLabActuallyVisible` computed constant.
  - **Action:** Update the `FloatingLab` rendering block to use the new visibility constant.

### Phase 2: Component Interface
- [ ] **Task 2.1:** Update `src/components/TokenViewer.tsx`.
  - **Action:** Update `TokenViewerProps` to include `showLab` and `onToggleLab`.
  - **Action:** Add `LuFlaskConical` to icons import.

### Phase 3: Header Integration
- [ ] **Task 3.1:** Add Toggle Button to `TokenViewer.tsx`.
  - **Anchor:** Next to the "Studio 🚀" button.
  - **Action:** Implement `IconButton` with active state styling.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify visibility behavior.
  - **Check:** Explorer starts clean (no lab).
  - **Check:** Toggle shows lab in Explorer.
  - **Check:** Studio ALWAYS shows lab.
- [ ] **Task 4.2:** Syntax & Build.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `FloatingLab` depends on `selectedProject`, `overrides`, and `globalTokens`. These are all managed in `App.tsx`, so visibility change is safe.
- **Anchor Point:** `App.tsx:105` - Current `FloatingLab` render logic.
- **Anchor Point:** `TokenViewer.tsx:255` - Header action cluster.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `057-S1-IDEA-on-demand-floating-lab.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "ui: isolate floating lab to studio and provide optional explorer toggle"

---

**Lock 3 Applied:** Identified exactly where the rendering logic lives in `App.tsx`. Checked dependencies.
