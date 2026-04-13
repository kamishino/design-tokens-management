# 🔨 BUILD: Standardized Token Types & Reference UI

**ID:** 065
**Type:** BUILD
**Slug:** standardized-token-types
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Type Registry Overhaul
- [ ] **Task 1.1:** Update `src/components/explorer/TokenEditModal.tsx`.
  - **Action:** Replace `TOKEN_TYPES` with the new grouped `TOKEN_TYPE_GROUPS` structure.
  - **Action:** Refactor the type dropdown to support `<optgroup>` rendering.

### Phase 2: Input UI Refactor
- [ ] **Task 2.1:** Implement the docked "Link" button.
  - **Anchor:** "Value" input field.
  - **Action:** Use `InputGroup` + `InputRightElement` (or Chakra v3 `Group`).
  - **Logic:** Bind `onClick` to trigger the reference picker.

### Phase 3: Visual Identity
- [ ] **Task 3.1:** Update `src/components/explorer/ReferencePicker.tsx`.
  - **Action:** Expand `TypeIcon` mapping to handle `borderRadius`, `borderWidth`, `opacity`, etc.
  - **Icon Choice:** Use the ones defined in S2-SPEC.

### Phase 4: Validation
- [ ] **Task 4.1:** Functional Check.
  - **Check:** Ensure selecting a type from a nested group works correctly.
  - **Check:** Ensure the "Link" button opens the picker even if `{` hasn't been typed yet.
- [ ] **Task 4.2:** Build Verification.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Existing tokens might use old type names. The dropdown should gracefully handle values that aren't in the new list by falling back to "Other".
- **Anchor Point:** `TokenEditModal.tsx:24` (Type list).
- **Anchor Point:** `ReferencePicker.tsx:18` (Icon mapping).

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `065-S1-IDEA-standardized-token-types.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active action.
- **Commit:** "feat: standardize token types and add visual reference trigger"

---

**Lock 3 Applied:** Checked for potential type mismatches. Ensured the "Link" button logic complements the existing keyboard detection without creating a conflict.
