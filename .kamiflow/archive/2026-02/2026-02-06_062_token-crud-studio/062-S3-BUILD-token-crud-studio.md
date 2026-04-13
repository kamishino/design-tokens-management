# 🔨 BUILD: Figma-Inspired Token CRUD Studio

**ID:** 062
**Type:** BUILD
**Slug:** token-crud-studio
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Persistence Layer Expansion
- [ ] **Task 1.1:** Refactor `scripts/vite-plugin-sync-tokens.ts`.
  - **Action:** Support `targetPath` parameter.
  - **Action:** Implement `delete` logic for specific keys.
  - **Lock 3:** Ensure backward compatibility for the existing "Floating Lab" client sync.

### Phase 2: Management UI Shell
- [ ] **Task 2.1:** Add `editMode` state to `TokenViewer.tsx`.
- [ ] **Task 2.2:** Implement the View/Manage Switcher in the `TokenViewer` header.
- [ ] **Task 2.3:** Add "Create" buttons to category headers in `TokenViewer`.

### Phase 3: Token Editor Modal
- [ ] **Task 3.1:** Create `src/components/explorer/TokenEditModal.tsx`.
  - **Logic:** Handle state for Create vs. Edit (pre-filling data).
  - **Action:** Include Type dropdown and Value preview.
- [ ] **Task 3.2:** Integrate Modal into `TokenViewer`.

### Phase 4: Table Grid Management
- [ ] **Task 4.1:** Update `TokenTable.tsx`.
  - **Action:** Conditional column rendering based on `editMode`.
  - **Action:** Connect Edit/Delete icons to the Modal/API.

### Phase 5: Validation & Stress Test
- [ ] **Task 5.1:** Perform CRUD on a Global token.
- [ ] **Task 5.2:** Perform CRUD on a Client token.
- [ ] **Task 5.3:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** The Vite plugin currently assumes all writes go to `overrides.json`.
- **Anchor Point:** `vite-plugin-sync-tokens.ts:27` (path construction).
- **Side Effect:** Changing a token in the UI must trigger a re-render of the dependency graph (Task 059) to keep lineage accurate.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `062-S1-IDEA-token-crud-studio.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "feat: implement browser-based token CRUD with Figma-inspired editor"

---

**Lock 3 Applied:** Codebase searched for existing save endpoints. Identified the need for a graph refresh after sync.
