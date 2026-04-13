# 🔨 BUILD: Dynamic Token File Mirror

**ID:** 055
**Type:** BUILD
**Slug:** dynamic-token-file-mirror
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Dynamic Scanner Utility
- [ ] **Task 1.1:** Create `src/utils/fs-scanner.ts`.
  - **Logic:** Use `import.meta.glob('/tokens/**/*.json')`.
  - **Function:** `buildTreeFromPaths(paths: string[]): FileNode[]`.
  - **Export:** `getDynamicTokenTree(): FileNode[]`.
  - **Lock 3:** Ensure paths are normalized (remove leading `/` if needed for tree ID but keep for `fullPath`).

### Phase 2: Refactor Path Utilities
- [ ] **Task 2.1:** Update `src/utils/path-tree.ts`.
  - **Action:** Export `FileNode` interface.
  - **Action:** Deprecate/Remove `generateGlobalTree` (it's hardcoded and incomplete).
  - **Action:** Keep `mapManifestToTree` as a fallback for CSS projects if needed, but prioritize the dynamic tree.

### Phase 3: Sidebar Integration
- [ ] **Task 3.1:** Update `src/components/explorer/FileExplorer.tsx`.
  - **Anchor:** `useMemo` for `tree`.
  - **Action:** Replace `generateGlobalTree()` with `getDynamicTokenTree()`.
  - **Action:** Filter the dynamic tree based on `context` (e.g., if `context === 'primitives'`, show the `global` branch).
- [ ] **Task 3.2:** Fix "Explorer" View.
  - **Action:** If `context === 'explorer'`, show the `clients` branch of the dynamic tree.

### Phase 4: Verification
- [ ] **Task 4.1:** Verify `colors.json` selection.
  - **Check:** Click `tokens/global/base/colors.json` and ensure it opens in the Viewer.
- [ ] **Task 4.2:** Verify folder structure.
  - **Check:** Confirm `tokens/global/base` folder correctly expands and lists all 11+ files.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `src/utils/path-tree.ts` is used by `FileExplorer.tsx`.
- **Anchor Point:** `FileExplorer.tsx:37` currently uses `generateGlobalTree()`.
- **Anchor Point:** `FileExplorer.tsx:38` uses `mapManifestToTree(manifest)`.
- **Dependency:** `useGlobalTokens.ts` and `TokenViewer.tsx` depend on correct `fullPath` (starting with `/tokens/`) to fetch JSON.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `055-S1-IDEA-dynamic-token-file-mirror.md` after completion.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step to Task 056.
- **Commit:** "feat: implement dynamic token file discovery via Vite globbing"

---

**Lock 3 Applied:** Codebase searched. Anchor points identified. Regressions mitigated by maintaining `fullPath` integrity.
