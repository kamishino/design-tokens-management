# 🔨 BUILD: Domain-Aware Token Graph

**ID:** 059
**Type:** BUILD
**Slug:** domain-aware-token-graph
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Data Loader Refactor
- [ ] **Task 1.1:** Update `src/hooks/useGlobalTokens.ts`.
  - **Action:** Remove the `.filter()` that restricts loading to `/global/`.
  - **Action:** Pass `file.path` as the third argument to `parseTokensToDocs`.
  - **Logic:** `const allFiles = getDynamicTokenFiles();`

### Phase 2: Category Grouping Update
- [ ] **Task 2.1:** Update `src/utils/token-grouping.ts`.
  - **Action:** Refine `formatFileName` to extract the leaf filename from a full path if needed for the `title`.
  - **Action:** Ensure `fileGroups[filename]` uses the full path as the key.

### Phase 3: UI Integration
- [ ] **Task 3.1:** Update `src/components/TokenViewer.tsx`.
  - **Anchor:** `displayCategories` useMemo.
  - **Action:** Change `selectedProject.toLowerCase().includes(cat.id.toLowerCase())` to a more robust equality check or path-aware match.
  - **Action:** Update the "Active Path" display in the header to show the full `selectedProject` string.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify Client Visibility.
  - **Check:** Click a file in `tokens/clients/...` and verify tokens appear.
- [ ] **Task 4.2:** Verify Collision Safety.
  - **Check:** Ensure Global `colors.json` and Client `colors.json` do not merge their tokens.
- [ ] **Task 4.3:** Full Build.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `TokenViewer` currently uses `selectedProject.toLowerCase().includes(cat.id.toLowerCase())`. This was a "loose" match because `cat.id` was just `colors.json`. With `cat.id` becoming `/tokens/.../colors.json`, we can switch to strict matching.
- **Anchor Point:** `TokenViewer.tsx:178` (Filtering logic).
- **Anchor Point:** `useGlobalTokens.ts:14` (Filtering in loader).

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `059-S1-IDEA-domain-aware-token-graph.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "feat: implement domain-aware token loading with full-path identity"

---

**Lock 3 Applied:** Identified the loose matching logic in `TokenViewer` as a regression risk if not updated to strict path matching.
