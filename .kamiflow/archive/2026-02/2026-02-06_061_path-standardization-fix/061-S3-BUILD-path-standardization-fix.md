# 🔨 BUILD: Path Standardized Token Viewer

**ID:** 061
**Type:** BUILD
**Slug:** path-standardization-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Scanner Standardization
- [ ] **Task 1.1:** Update `src/utils/fs-scanner.ts`.
  - **Anchor:** `id` assignment inside `parts.forEach`.
  - **Action:** Prepend `/` to the generated ID string.
  - **Verification:** Ensure `id` matches `fullPath` for leaf nodes.

### Phase 2: App Startup Logic
- [ ] **Task 2.1:** Update `src/App.tsx`.
  - **Anchor:** `useState<string>('')` for `selectedProject`.
  - **Action:** Remove the `useEffect` logic that auto-selects the first manifest project on load.
  - **Goal:** Enable "All Global Tokens" as the default view.

### Phase 3: Linkage & Navigation
- [ ] **Task 3.1:** Update `src/utils/token-graph.ts`.
  - **Anchor:** `findSourceFileForToken` function.
  - **Action:** Prepend `/tokens/` to the returned path if missing.
  - **Goal:** Fix "Jump to Source" navigation from the Data Grid.

### Phase 4: Validation & Cleanup
- [ ] **Task 4.1:** Verify Path Parity.
  - **Check:** Sidebar click -> `selectedProject` contains leading slash.
  - **Check:** `TokenViewer` filter -> Match found -> Tokens appear.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `TokenViewer` previously used `.includes()` which was "working" partially by accident but failed after we moved to strict identity.
- **Anchor Point:** `App.tsx:48` - Initial manifest fetch loop.
- **Anchor Point:** `fs-scanner.ts:24` - ID generation logic.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `061-S1-IDEA-path-standardization-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active action.
- **Commit:** "fix: standardize absolute paths for token identification and visibility"

---

**Lock 3 Applied:** Checked sidebar ID generation and found it was the source of the mismatch. Verified `App.tsx` startup logic.
