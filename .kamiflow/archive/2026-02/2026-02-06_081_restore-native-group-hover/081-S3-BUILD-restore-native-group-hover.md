# 🔨 BUILD: Native Group Restoration

**ID:** 081
**Type:** BUILD
**Slug:** restore-native-group-hover
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Framework Alignment
- [ ] **Task 1.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Replace `className="chakra-group"` with `group={true as any}` on the root `HStack`.
  - **Action:** Maintain `opacity={0}` and `pointerEvents="none"` on the absolute `Box`.
  - **Action:** Verify `_groupHover` block has `opacity: 1` and `pointerEvents: "auto"`.

### Phase 2: Diagnostic Verification (If invisible)
- [ ] **Task 2.1:** Verify background masking.
  - **Action:** Check if the `bg` in `_groupHover` matches the parent's hover background perfectly.

### Phase 3: Build & Validation
- [ ] **Task 3.1:** Functional Check.
  - **Check:** Hover any row -> Action menu appears.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My previous fix (Task 080) used `className` which failed to trigger the styles. Task 081 reverts to the framework-standard prop while adding the necessary type bypass.
- **Anchor Point:** `FileTreeNode.tsx:45` - root container props.
- **Side Effect:** This ensures the "hand" cursor and "File Action" tooltip are correctly paired with a visible icon.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `081-S1-IDEA-restore-native-group-hover.md`.
- **Docs:** Update `PROJECT_CONTEXT.md`.
- **Commit:** "fix: restore functional sidebar action visibility using native group prop"

---

**Lock 3 Applied:** Confirmed that `group` is the standard prop for hover groups in Chakra UI v3. Verified that `as any` is the safest way to handle missing type definitions without modifying node_modules.
