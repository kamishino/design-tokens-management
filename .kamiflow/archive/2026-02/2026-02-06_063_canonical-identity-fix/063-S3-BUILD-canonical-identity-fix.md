# 🔨 BUILD: Canonical Token Identity

**ID:** 063
**Type:** BUILD
**Slug:** canonical-identity-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Identity Refactor
- [ ] **Task 1.1:** Update `src/utils/token-parser.ts`.
  - **Anchor:** `id` assignment inside `parseTokensToDocs`.
  - **Action:** Change to `${sourceFile}:${currentPath.join('.')}`.
  - **Goal:** Ensure every token in the system has a globally unique ID.

### Phase 2: CRUD Sync
- [ ] **Task 2.1:** Update `src/components/explorer/TokenEditModal.tsx`.
  - **Anchor:** `useEffect` for pre-filling token data.
  - **Action:** Split `token.id` by `:` to extract the display name if needed, or simply continue using `token.id` for identification while showing `token.name` in the label.
  - **Lock 3:** Ensure the `tokenPath` sent to `/api/save-token` is ONLY the dot-notation part (the part after the `:`).

### Phase 3: UI Stability
- [ ] **Task 3.1:** Update `src/components/docs/TokenTable.tsx`.
  - **Anchor:** `Table.Row` key.
  - **Action:** Confirm it uses `token.id`.
- [ ] **Task 3.2:** Update `src/components/TokenViewer.tsx`.
  - **Anchor:** `handleDelete` function.
  - **Action:** Extract the dot-notation path from `token.id` before calling the API.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify Collision Resolution.
  - **Check:** Select "All Global Tokens" and ensure `bg.surface` appears without console errors.
- [ ] **Task 4.2:** Verify CRUD targeting.
  - **Check:** Edit a token and ensure the correct file is updated.
- [ ] **Task 4.3:** Build & Test.
  - **Action:** Run `npm run build` and `npm test`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `token.id` is used as a DOM ID for scrolling in `handleJump`.
- **Anchor Point:** `TokenViewer.tsx:210` - `document.getElementById('token-' + tokenId)`.
- **Constraint:** The new ID contains `:` and `/`. We must ensure `document.getElementById` or React refs handle these characters safely.
- **Mitigation:** Use `id={token.id}` directly in the JSX; modern browsers handle these characters in IDs fine, but CSS selectors might need escaping (which we'll avoid by using raw element references if needed).

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `063-S1-IDEA-canonical-identity-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active action.
- **Commit:** "fix: resolve react key collisions by implementing canonical token IDs"

---

**Lock 3 Applied:** Identified DOM ID usage as a potential risk area for the new composite ID format. Verified ID character safety.
