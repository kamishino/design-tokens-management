# 🔨 BUILD: Smart Reference Overrider

**ID:** 067
**Type:** BUILD
**Slug:** smart-reference-overrider
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Logic Expansion
- [ ] **Task 1.1:** Add `previousLiteral` state to `TokenEditModal.tsx`.
- [ ] **Task 1.2:** Update `handleSelectReference`.
  - **Action:** Add the conditional cache logic (`setPreviousLiteral(value)`).
  - **Action:** Ensure the entire value is replaced by the new reference.
- [ ] **Task 1.3:** Update `handleValueChange`.
  - **Action:** Reset `previousLiteral` to `null` if the user types anything new.

### Phase 2: UI Integration
- [ ] **Task 2.1:** Implement the "Restore" button UI.
  - **Anchor:** Below the `HStack` containing the Value input.
  - **Action:** Render a small subtle button showing the cached value.
- [ ] **Task 2.2:** Create `handleRestoreValue`.
  - **Action:** Revert `value` to `previousLiteral` and clear the cache.

### Phase 3: Validation
- [ ] **Task 3.1:** Verify Replacement.
  - **Check:** Typing `100` -> Select Reference -> Value becomes `{ref}`.
- [ ] **Task 3.2:** Verify Restore.
  - **Check:** Click "Restore original: 100" -> Value becomes `100`.
- [ ] **Task 3.3:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My previous fix standardized absolute paths (Task 061). This fix must ensure that the injected `{tokenName}` is the correctly formatted dot-notation name, which it already is.
- **Anchor Point:** `TokenEditModal.tsx:90` - `handleSelectReference` location.
- **Dependency:** No new libraries needed.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `067-S1-IDEA-smart-reference-overrider.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active action.
- **Commit:** "fix: implement smart reference replacement with restore utility in token editor"

---

**Lock 3 Applied:** Checked the interaction between the new `previousLiteral` state and existing `handleValueChange` logic.
