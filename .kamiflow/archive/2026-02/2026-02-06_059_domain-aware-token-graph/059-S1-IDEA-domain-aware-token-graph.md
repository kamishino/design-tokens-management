# 💡 IDEA: Domain-Aware Token Graph

**ID:** 059
**Type:** IDEA
**Slug:** domain-aware-token-graph
**Status:** APPROVED
**Chosen Option:** Option B (The Domain-Aware Graph)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/hooks/useGlobalTokens.ts`: Confirmed it currently filters out non-global tokens.
- `src/utils/token-parser.ts`: Confirmed it uses `sourceFile` for grouping.
- `src/components/TokenViewer.tsx`: Confirmed it filters by `cat.id`.

✅ **Functions Verified:**
- `getDynamicTokenFiles`: Returns all JSON files but `useGlobalTokens` ignores them.
- `groupTokensByFile`: Groups based on the `sourceFile` string.

⚠️ **Assumptions Made:**
- Every JSON file in `tokens/` (e.g., `tokens/clients/brand-a/app-1/colors.json`) should contribute to the central dependency graph.
- Using full relative paths as IDs will solve the "Ghost Tokens" problem and prevent collisions between similar file names in different project folders.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the design token graph into a truly "Domain-Aware" system. By loading every JSON file in the repository into the central state and identifying them by their full file-system path, we eliminate the current "Ghost" state where client-level tokens are invisible. This ensures 100% visibility in the TokenViewer and full dependency resolution across Global and Client boundaries.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You discovered that Client > Project tokens are invisible. Investigation showed that the loader was hard-coded to ignore anything outside the `/global/` folder.
- **Why this option?** Option B provides a unified source of truth. It allows us to keep specific filenames (like `colors.json`) inside client folders without them colliding with the global `colors.json`, as they will be identified by their full unique paths.

## 3. Core Problem 🚩

- **Incomplete Visibility:** Client-specific tokens are ignored by the `useGlobalTokens` hook.
- **Path Collision Risk:** If we simply loaded all files, two files named `colors.json` (one Global, one Client) would merge their tokens into a single confusing category.
- **UI Disconnect:** The header currently shows partial paths, making it hard to identify the exact file being inspected.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Exhaustive Loading** | Must Have | Load ALL JSON files discovered by the FS scanner. |
| **Path-Based Identity** | Must Have | Use full relative path (e.g. `/tokens/clients/...`) as the `sourceFile` ID. |
| **Full Path Header** | Must Have | Update `TokenViewer` to show the complete path in the "Active" indicator. |
| **Category Mapping** | Must Have | Ensure `groupTokensByFile` uses the new unique path IDs. |

## 5. Technical Approach 🏗️

1. **Refactor Hook:** Remove the `.filter(f => f.path.includes('/global/'))` in `src/hooks/useGlobalTokens.ts`.
2. **Normalize Parser:** Pass the **full relative path** to `parseTokensToDocs` instead of just the filename.
3. **Update UI Logic:**
   - In `TokenViewer.tsx`, update `displayCategories` to match the `selectedProject` (which is already a path) against the new full-path `cat.id`.
   - Update the header breadcrumbs/text to show the raw `selectedProject` string.
4. **Graph Enrichment:** Ensure `enrichTokensWithLineage` in `token-graph.ts` still functions correctly with the expanded token set.

## 6. Success Criteria ✅

- [ ] Selecting a client-specific JSON file in the sidebar displays its tokens in the Table.
- [ ] No tokens from different files are merged into the same category unless they share the same physical path.
- [ ] The TokenViewer header shows the exact file path being viewed.

## 7. Estimated Timeline ⏳

1 Day (Core logic + UI sync).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/059-S1-IDEA-domain-aware-token-graph.md` to create detailed specification.
