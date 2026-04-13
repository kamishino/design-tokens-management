# 🔨 BUILD: Sidebar Hover Fix & Folder Actions

**ID:** 077
**Type:** BUILD
**Slug:** fix-sidebar-hover-actions
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Layout Refactor
- [ ] **Task 1.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Refactor the outer `HStack` to be `position="relative"`.
  - **Action:** Wrap primary content (Icon + Text) in a sub-HStack with `pr="32px"`.
  - **Action:** Move `FileActionMenu` into an absolute-positioned container at the right edge.
  - **Style:** Match container background to hover state (`gray.50` / `blue.100`).

### Phase 2: Functional Expansion
- [ ] **Task 2.1:** Enable Folder Actions.
  - **Action:** Remove the `!isFolder` conditional around the action menu container.
  - **Verification:** Ensure folders now show the "..." on hover.

### Phase 3: Visual Polish
- [ ] **Task 3.1:** Smooth Transitions.
  - **Action:** Ensure `opacity` and `background-color` transitions are consistent (0.1s - 0.2s).
  - **Action:** Verify `lineClamp` truncation works correctly with the reserved padding.

### Phase 4: Validation
- [ ] **Task 4.1:** Functional Check.
  - **Check:** Hover long filename -> "..." button appears over the end of the text.
  - **Check:** Hover folder -> "..." button appears.
  - **Check:** Click "..." -> Menu opens without toggling folder expansion.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My recent cleanup (Task 076) refactored the menu into `FileActionMenu`. This fix (Task 077) builds on that by perfecting its positioning.
- **Anchor Point:** `FileTreeNode.tsx:35` - The main rendering structure.
- **Side Effect:** This change will make the sidebar feel much more responsive and "expensive" by providing stable, predictable action targets.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `077-S1-IDEA-fix-sidebar-hover-actions.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` active context.
- **Commit:** "fix: implement absolute overlay for sidebar actions and enable folder support"

---

**Lock 3 Applied:** Verified that `FileActionMenu` is already generic enough to handle folder paths. Confirmed `FileTreeNode` is the exclusive component for sidebar row rendering.
