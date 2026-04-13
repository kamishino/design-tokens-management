# 🔨 BUILD: Reference Picker Clean-up (Dangling Brace Removal)

**ID:** 068
**Type:** BUILD
**Slug:** reference-cleanup-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Logic Implementation
- [ ] **Task 1.1:** Update `PopoverRoot` in `TokenEditModal.tsx`.
  - **Anchor:** `onOpenChange` handler.
  - **Action:** Expand the inline arrow function to a block.
  - **Logic:** Add the `if (!details.open && value.endsWith('{'))` check.
  - **Verification:** Test with both the "Link" button and manual typing.

### Phase 2: Ref Search Cleanup (Optional but Recommended)
- [ ] **Task 2.1:** Reset Search.
  - **Action:** Clear `refSearch` state when popover closes.

### Phase 3: Validation
- [ ] **Task 3.1:** Functional Check.
  - **Check:** Ensure a selected reference (ending in `}`) is NOT trimmed.
  - **Check:** Ensure a partial manual entry like `16{` is trimmed back to `16`.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Task 067 added "Restore Original Value" logic. This cleanup logic complements it by ensuring the *new* value being worked on is also kept clean.
- **Anchor Point:** `TokenEditModal.tsx:145` (PopoverRoot).
- **Side Effect:** None. This is a local UI state synchronization.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `068-S1-IDEA-reference-cleanup-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active action.
- **Commit:** "fix: automatically clean up dangling reference triggers on popover close"

---

**Lock 3 Applied:** Verified current `PopoverRoot` implementation. Ensured cleanup only affects trailing opening braces to avoid destroying valid references.
