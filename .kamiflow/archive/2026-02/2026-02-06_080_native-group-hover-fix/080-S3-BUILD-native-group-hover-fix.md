# 🔨 BUILD: Sidebar Visibility: Native Group Fix

**ID:** 080
**Type:** BUILD
**Slug:** native-group-hover-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Selector Update
- [ ] **Task 1.1:** Update root `HStack` in `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Replace `role="group"` with the `group` boolean prop.
  - **Verification:** Ensure the component still renders without layout shifts.

### Phase 2: Action Container Refactor
- [ ] **Task 2.1:** Update the absolute `Box` container.
  - **Action:** Remove `visibility="hidden"`.
  - **Action:** Add `pointerEvents="none"` to the base props.
  - **Action:** Add `pointerEvents: "auto"` to the `_groupHover` object.
  - **Action:** Keep `opacity={0}` (idle) and `opacity: 1` (hover).

### Phase 3: Validation
- [ ] **Task 3.1:** Functional Verification.
  - **Check:** Hover any row and verify the "..." button is visible.
  - **Check:** Click the button and verify the menu opens correctly.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Task 079 introduced `visibility="hidden"`, which we've now identified as a potential blocker for interaction if the selector chain is weak. Moving to `pointer-events` is more idiomatic for CSS transitions.
- **Anchor Point:** `FileTreeNode.tsx:25` - Root container.
- **Side Effect:** This fix is 100% backward compatible with existing folder/file structures.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `080-S1-IDEA-native-group-hover-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md`.
- **Commit:** "fix: replace role group with native group prop to restore sidebar action visibility"

---

**Lock 3 Applied:** Verified that `FileTreeNode` is the only component using this hover pattern in the sidebar. Confirmed that the `group` prop is standard in Chakra UI v3.
