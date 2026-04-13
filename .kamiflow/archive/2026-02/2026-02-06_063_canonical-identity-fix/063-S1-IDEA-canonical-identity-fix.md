# 💡 IDEA: Canonical Token Identity Fix (React Key Bug)

**ID:** 063
**Type:** IDEA
**Slug:** canonical-identity-fix
**Status:** APPROVED
**Chosen Option:** Option A (The Canonical ID Fix)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/utils/token-parser.ts`: `TokenDoc.id` currently uses `currentPath.join('.')`, which causes collisions.
- `src/components/docs/TokenTable.tsx`: Uses `token.id` as the React `key`.
- `src/components/TokenViewer.tsx`: Aggregates tokens in "View All" mode, surfacing collisions.

✅ **Functions Verified:**
- `parseTokensToDocs`: Confirmed non-unique ID generation logic.

⚠️ **Assumptions Made:**
- Standardizing `TokenDoc.id` to `[sourceFile]:[tokenPath]` will fix the duplicate key `bg.surface` error.
- All CRUD and Jump logic will be updated to handle the new composite ID format.

🚫 **Hallucination Risks:** None. Error log explicitly points to non-unique keys.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Eliminate the "Duplicate Key" console errors and restore 100% visibility in the Token Viewer by establishing a **Canonical Token Identity**. By redefining the Token ID as a unique composite of its source file and token path, we ensure that tokens with identical names (e.g. `bg.surface` from Global vs Client) can safely coexist in the same Data Grid without breaking React's reconciliation engine.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** React reported non-unique keys for `bg.surface`. This happens because when "All Files" are viewed, the generic dot-notation name is used as the primary key, failing when multiple domains are loaded.
- **Why this option?** Option A is the cleanest architectural fix. It anchors every token to its specific file location within its ID, ensuring 100% uniqueness and improving the reliability of the entire dependency graph.

## 3. Core Problem 🚩

- **React Reconciliation Failure:** Duplicate keys cause UI glitches, missing rows, and console spam.
- **Ambiguous Identity:** The system cannot distinguish between a Global token and a Client override if they share the same name.
- **Filtering Disconnect:** My previous fix for absolute paths was partially blocked by this underlying identity collision.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Composite ID Generation**| Must Have | `id = [sourceFile]:[tokenPath]`. |
| **Identity/Name Split** | Must Have | Keep `token.name` for UI, use `token.id` for logic. |
| **CRUD Update** | Must Have | Update Edit/Delete handlers to use the new ID format. |
| **Jump Navigation Fix** | Must Have | Ensure lineage jumping maps to unique IDs. |

## 5. Technical Approach 🏗️

1. **Parser Refactor:** Update `src/utils/token-parser.ts` to construct `id` using the `sourceFile` path.
2. **Standardization:** Ensure `sourceFile` uses the absolute path format starting with `/`.
3. **Table Sync:** Verify `TokenTable.tsx` correctly handles the display vs. identity distinction.
4. **CRUD Sync:** Update `TokenViewer.tsx` handlers to pass the full `token.id` to the API.

## 6. Success Criteria ✅

- [ ] Console log shows 0 "Encountered two children with the same key" errors.
- [ ] All tokens (Global + Client) are visible in the "All Files" view.
- [ ] Clicking "Edit" or "Delete" targets the correct specific token in the specific file.

## 7. Estimated Timeline ⏳

0.5 Days (Logic Standardisation).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/063-S1-IDEA-canonical-identity-fix.md` to create detailed specification.
