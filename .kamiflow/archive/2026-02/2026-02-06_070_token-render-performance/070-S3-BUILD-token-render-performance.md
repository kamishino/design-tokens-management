# 🔨 BUILD: Performance Overhaul: Memoized Token Rendering

**ID:** 070
**Type:** BUILD
**Slug:** token-render-performance
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Callback Stability
- [ ] **Task 1.1:** Update `src/components/TokenViewer.tsx`.
  - **Action:** Wrap `handleJump`, `handleEdit`, and `handleDelete` in `useCallback`.
  - **Action:** (Verification) Ensure `handleHover` already has a stable reference.

### Phase 2: Component Extraction
- [ ] **Task 2.1:** Refactor `src/components/docs/TokenTable.tsx`.
  - **Action:** Extract the `Table.Row` block into a new `TokenRow` component.
  - **Action:** Wrap `TokenRow` in `React.memo`.
  - **Action:** Import `memo` from `react`.

### Phase 3: Integration
- [ ] **Task 3.1:** Update `TokenTable` loop.
  - **Action:** Replace raw `Table.Row` mapping with `<TokenRow />`.
  - **Action:** Pass all required props (token, editMode, handlers).

### Phase 4: Validation
- [ ] **Task 4.1:** Manual Performance Check.
  - **Check:** Toggle View/Manage modes.
  - **Expectation:** Switch is instantaneous without perceptible lag.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `TokenTable` is used in multiple views (Filtered vs Full). Memoization will benefit all views.
- **Anchor Point:** `TokenTable.tsx:75` - The start of the table body mapping.
- **Side Effect:** Correctly memoizing rows will also prevent the "hover ghosting" issue where the entire table re-renders when the mouse moves over a row.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `070-S1-IDEA-token-render-performance.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active performance optimizations.
- **Commit:** "perf: implement memoized token rows to eliminate mode-switch lag"

---

**Lock 3 Applied:** Searched for usages of `TokenTable`. Verified that all interaction handlers are passed down from `TokenViewer`.
