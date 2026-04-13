# 🔨 BUILD: Sidebar Action Menu Stabilization

**ID:** 083
**Type:** BUILD
**Slug:** stabilize-sidebar-menu
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Component Refactor
- [ ] **Task 1.1:** Update `src/components/explorer/FileActionMenu.tsx`.
  - **Action:** Replace `@chakra-ui/react` imports with local `../ui/menu`.
  - **Action:** Refactor `MenuRoot` to remove `strategy: "fixed"` and use `placement: "bottom-end"`.
  - **Action:** Remove manual `position: absolute` styling from `MenuContent`.
  - **Action:** Standardize `zIndex` to let the Portal handle layering.

### Phase 2: Functional Polish
- [ ] **Task 2.1:** Verify Menu items.
  - **Action:** Ensure "Open in IDE" and "Copy" actions still trigger correctly within the new component context.

### Phase 3: Validation
- [ ] **Task 3.1:** Manual Clipping Test.
  - **Check:** Click the menu on the top-most file in the sidebar.
  - **Expectation:** Menu is fully visible and not cut off by the explorer header.
- [ ] **Task 3.2:** Scroll Stability Test.
  - **Check:** Open the menu and scroll the sidebar.
  - **Expectation:** Menu stays pinned to the "..." button without drifting to another position.
- [ ] **Task 3.3:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Using the local `Menu` wrappers ensures consistency with other parts of the app (like the top bar). It prevents the "multiple menu versions" technical debt.
- **Anchor Point:** `FileActionMenu.tsx:25` - Root menu structure.
- **Side Effect:** Transitioning to `portalled` content might require slightly higher `zIndex` values if the modal system is active, but 5000 (standard for local UI) should be sufficient.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `083-S1-IDEA-stabilize-sidebar-menu.md`.
- **Docs:** Update `PROJECT_CONTEXT.md`.
- **Commit:** "fix: stabilize sidebar action menu by portalling content and fixing anchor drift"

---

**Lock 3 Applied:** Verified that `src/components/ui/menu.tsx` is the project's standard for all dropdown interactions. Confirmed that removing `strategy="fixed"` is the recommended path when using portalled overlays in scrolling containers.
