# 🔨 BUILD: High-Fidelity Token Reference Picker

**ID:** 064
**Type:** BUILD
**Slug:** token-reference-autocomplete
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Foundation & Data
- [ ] **Task 1.1:** Update `TokenEditModal.tsx` to receive `globalTokens`.
  - **Anchor:** Component props.
- [ ] **Task 1.2:** Implement reference detection logic.
  - **Logic:** Check if the last character typed is `{` or if the cursor is inside a `{}` block.

### Phase 2: Picker Component
- [ ] **Task 2.1:** Create `src/components/explorer/ReferencePicker.tsx`.
  - **Action:** Build the UI using Chakra v3 `List` and `Box`.
  - **Visual:** Map `color` types to swatches.
- [ ] **Task 2.2:** Implement Filtering Logic.
  - **Filter:** Scope to `/global/base/`.
  - **Filter:** Sort by `type` match first.

### Phase 3: Integration & Injection
- [ ] **Task 3.1:** Integrate Picker into `TokenEditModal.tsx`.
  - **Action:** Position using `Popover` or absolute positioning relative to input.
- [ ] **Task 3.2:** Implement `handleSelectReference`.
  - **Logic:** Replace the `{...` segment with `{tokenName}`.

### Phase 4: Validation
- [ ] **Task 4.1:** Stress Test.
  - **Check:** Search for `neutral` tokens and verify swatches.
- [ ] **Task 4.2:** Syntax & Build.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `TokenEditModal` is used by the CRUD system. Adding data selection shouldn't affect the save API.
- **Dependency:** `useGlobalTokens` hook provides the library.
- **Constraint:** Ensure `id` (canonical) vs `name` (dot-path) are handled correctly. We reference by `name`.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `064-S1-IDEA-token-reference-autocomplete.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "feat: implement high-fidelity token reference picker with visual swatches"

---

**Lock 3 Applied:** Checked `TokenEditModal` dependencies. Verified that `useGlobalTokens` is already stable and available for use in the picker.
