# 🔨 BUILD: Sidebar Visibility: Z-Index & Opacity Force

**ID:** 079
**Type:** BUILD
**Slug:** force-sidebar-action-visibility
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Interaction Fix
- [ ] **Task 1.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Anchor:** The absolute-positioned `Box` containing `FileActionMenu`.
  - **Action:** Add `visibility="hidden"` and `zIndex={100}` to the base props.
  - **Action:** Add `visibility: "visible"` to the `_groupHover` object.
  - **Action:** Ensure `bg` matches the row's hover colors (`blue.100` for active, `gray.50` for others).

### Phase 2: Icon Contrast
- [ ] **Task 2.1:** (Optional) Verify icon color in `FileActionMenu.tsx`.
  - **Action:** If still hard to see, ensure it uses a more prominent color like `gray.600`.

### Phase 3: Validation
- [ ] **Task 3.1:** Manual Verification.
  - **Check:** Hover rows in Chrome and verify the "..." button is clearly visible.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Task 078 removed `overflow="hidden"`. This fix (079) works in tandem by ensuring that once the boundary is open, the child is painted with enough priority to be seen.
- **Anchor Point:** `FileTreeNode.tsx:85` - Action menu container box.
- **Side Effect:** A high `zIndex` of 100 is safe within the sidebar column as it won't interfere with main content or top-level modals (which start at 1000+).

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `079-S1-IDEA-force-sidebar-action-visibility.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` context.
- **Commit:** "fix: force sidebar action visibility with high z-index and visibility toggle"

---

**Lock 3 Applied:** Checked the z-index scale of the project. `Dialog` and `Popover` components in Chakra UI use much higher values, so 100 is the perfect "local priority" value.
