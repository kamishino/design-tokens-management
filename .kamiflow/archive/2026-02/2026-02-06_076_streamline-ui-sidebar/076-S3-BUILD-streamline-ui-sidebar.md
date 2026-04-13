# 🔨 BUILD: UI Streamlining & Sidebar Power-Up

**ID:** 076
**Type:** BUILD
**Slug:** streamline-ui-sidebar
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Pruning JumpOn
- [ ] **Task 1.1:** Update `src/components/docs/TokenTable.tsx`.
  - **Action:** Remove `onJump` prop from `TokenTable` and `TokenRow` interfaces.
  - **Action:** Remove the `HStack` trigger for jumping next to the raw value.
  - **Cleanup:** Remove `LuArrowUpRight` import.

### Phase 2: Pruning Settings UI
- [ ] **Task 2.1:** Update `src/components/TokenViewer.tsx`.
  - **Action:** Remove `LuSettings` icon button and `SettingsModal` usage.
- [ ] **Task 2.2:** Update `src/components/explorer/ActivityBar.tsx`.
  - **Action:** Remove the bottom `LuSettings` button.
- [ ] **Task 2.3:** Update `src/components/explorer/FileExplorer.tsx`.
  - **Action:** Remove `case 'settings'` rendering.

### Phase 3: Action Menu Refactor
- [ ] **Task 3.1:** Rename/Update `src/components/explorer/IdeMenuButton.tsx` -> `FileActionMenu.tsx`.
  - **Action:** Add "Copy Path" and "Copy Name" menu items.
  - **Logic:** Add `displayName` prop.
  - **Style:** Change positioning to better fit the sidebar.

### Phase 4: Sidebar Integration
- [ ] **Task 4.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Add `FileActionMenu` to the end of the `HStack`.
  - **Logic:** Hide by default, show on parent hover (`_groupHover`).
  - **Constraint:** Ensure it only appears for `type === 'file'`.

### Phase 5: Filesystem Cleanup
- [ ] **Task 5.1:** Delete orphaned files.
  - **File 1:** `src/components/explorer/SettingsModal.tsx`.
  - **File 2:** `src/components/explorer/CategoryAccordion.tsx`.

### Phase 6: Validation
- [ ] **Task 6.1:** Functional Check.
  - **Check:** Hover file in sidebar -> Menu appears.
  - **Check:** Table row -> No jump icon.
  - **Check:** Sidebar/Header -> No settings button.
- [ ] **Task 6.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `CategoryAccordion` was previously the main view before the Master Section refactor. Deleting it is safe now.
- **Anchor Point:** `FileTreeNode.tsx:25` - The main layout container for the row.
- **Dependency:** `useAppSettings` is still required for IDE paths, so keep the hook intact.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `076-S1-IDEA-streamline-ui-sidebar.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active cleanup.
- **Commit:** "refactor: streamline UI by removing legacy features and upgrading sidebar actions"

---

**Lock 3 Applied:** Verified that `SettingsModal` and `CategoryAccordion` are no longer imported in the active tree. Confirmed `FileTreeNode` is the standard for both Explorer and Primitives panels.
