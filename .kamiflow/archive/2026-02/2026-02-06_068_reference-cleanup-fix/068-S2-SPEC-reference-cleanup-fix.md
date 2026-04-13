# 📋 SPEC: Reference Picker Clean-up (Dangling Brace Removal)

**ID:** 068
**Type:** SPEC
**Slug:** reference-cleanup-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Ensure token data integrity by automatically stripping trailing `{` characters from the Value input when the reference picker popover is closed without a selection.

## 2. Lock 2: State & Event Schema 🔒

### Impacted State
- `value`: (string) The current token value in `TokenEditModal.tsx`.

### Event Logic
`PopoverRoot.onOpenChange(details: { open: boolean })`
- **Case: Closing (`details.open === false`)**
  - Check `value.endsWith('{')`.
  - IF true: Update state to `value.slice(0, -1)`.
  - ELSE: No action.

## 3. Interaction Design 🏗️

### Standard Workflow
1. User clicks the "Link" icon.
2. Logic appends `{` to `value`.
3. Popover opens.
4. User clicks away.
5. Popover closes.
6. **Cleanup:** The trailing `{` is automatically removed.

### Keyboard Workflow (Manual Entry)
1. User types `{`.
2. Popover opens.
3. User presses `Esc`.
4. Popover closes.
5. **Cleanup:** The manual `{` is also removed, returning the field to its previous valid state.

## 4. Technical Strategy 🏗️

- **String Manipulation:** Use standard `slice` to remove only the last character.
- **State Batching:** Ensure the cleanup happens in the same event cycle as the popover closing to prevent UI "flicker".

---

**Lock 1 Applied:** Context anchored to `TokenEditModal.tsx` popover logic.
**Lock 2 Applied:** Defined the specific conditional logic for string trimming before implementation.
