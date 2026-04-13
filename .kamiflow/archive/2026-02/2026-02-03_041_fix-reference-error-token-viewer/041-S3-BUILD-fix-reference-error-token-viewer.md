# 🔨 BUILD: Fix ReferenceError in TokenViewer

**ID:** 041
**Type:** BUILD
**Slug:** fix-reference-error-token-viewer
**Status:** READY
**Reference:** `041-S2-SPEC-fix-reference-error-token-viewer.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/TokenViewer.tsx`
- **Error:** Passing `value` and `setValue` which are not defined in the component scope. Actual state variables are `openItems` and `setOpenItems`.

## 2. Implementation Tasks 🔨

### Task 1: Correct Prop Mapping
- [ ] **Action:** Update `src/components/TokenViewer.tsx`.
  - Locate the `<CategoryAccordion>` instantiation.
  - Update `value` prop from `{value}` to `{openItems}`.
  - Update `onValueChange` prop from `{setValue}` to `{setOpenItems}`.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] App loads.
  - [ ] Clicking ToC links expands the accordion correctly (since `setOpenItems` is now reached).
