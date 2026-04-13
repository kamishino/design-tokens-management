# 🔨 BUILD: Sidebar Visibility & Overflow Fix

**ID:** 078
**Type:** BUILD
**Slug:** fix-sidebar-overflow-hover
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Layout Refactor
- [ ] **Task 1.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Find the root `HStack` and remove `overflow="hidden"`.
  - **Action:** Ensure the inner `HStack` (content) retains `overflow="hidden"`.
  - **Action:** Update the action `Box` `_groupHover` style to ensure visibility.

### Phase 2: Visual Verification
- [ ] **Task 2.1:** Manual Inspection.
  - **Check:** Hover rows and verify "..." button appears.
  - **Check:** Verify long filenames are still truncated and don't leak out of the sidebar.

### Phase 3: Build & Finalize
- [ ] **Task 3.1:** Run `npm run build` to ensure no regression.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My previous fix (Task 077) implemented the absolute layout but kept the `overflow="hidden"` at the top level, which I've now identified as the cause of the clipping.
- **Anchor Point:** `FileTreeNode.tsx:25` - Root container properties.
- **Side Effect:** Removing top-level overflow is safe because the sidebar itself (`FileExplorer.tsx`) has `overflowY="auto"`, which handles the main scroll context.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `078-S1-IDEA-fix-sidebar-overflow-hover.md`.
- **Docs:** Update `PROJECT_CONTEXT.md`.
- **Commit:** "fix: remove restrictive row overflow and repair sidebar action hover reveal"

---

**Lock 3 Applied:** Verified that `FileExplorer` provides the necessary clipping boundary for the whole sidebar, making per-row `overflow: hidden` unnecessary and counter-productive for overlays.
