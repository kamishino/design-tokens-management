# 💡 IDEA: Dynamic Token File Mirror

**ID:** 055
**Type:** IDEA
**Slug:** dynamic-token-file-mirror
**Status:** APPROVED
**Chosen Option:** Option A (Vite-Native Mirror)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileExplorer.tsx`: Sidebar implementation using `path-tree` utils.
- `src/utils/path-tree.ts`: Contains hardcoded `generateGlobalTree` logic.
- `tokens/`: Root directory containing nested `global` and `clients` folders.

✅ **Functions Verified:**
- `generateGlobalTree`: Confirmed hardcoded and incomplete (misses ~70% of files).
- `mapManifestToTree`: Confirmed mapping built artifacts (.css) only.

✅ **Dependencies Verified:**
- `react-icons/lu`: Used for `LuFileJson` and folder icons.
- `Vite`: Supports `import.meta.glob` for build-time FS scanning.

⚠️ **Assumptions Made:**
- Use of `import.meta.glob` will correctly pick up nested JSON files in `tokens/` regardless of depth.
- Folders with no JSON files will be omitted (Standard Glob behavior).

🚫 **Hallucination Risks:**
- None. Vite globbing is a standard feature for this stack.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the Sidebar Explorer from a hardcoded list of "Main" files into a live, high-fidelity mirror of the `tokens/` directory. Developers should see the exact folder structure (Global vs. Clients) and every JSON source file available, enabling a "File-First" mental model for token management.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current explorer is hardcoded, creating a disconnect between the file system and the UI. You requested a "File System" source of truth that is "Read-only" for now.
- **Why this option?** Option A (Vite-Native) is chosen because it leverages the existing build tool to generate the file list without requiring a custom API or a manual manifest update every time a file is added.

## 3. Core Problem 🚩

- **Incomplete Visibility:** Users can't see `breakpoints.json`, `shadows.json`, or new client project files unless they are manually added to the code.
- **Maintenance Overhead:** Adding a new token file requires a code change in `path-tree.ts`.
- **Misleading UI:** The explorer looks like a file system but behaves like a static menu.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Recursive FS Scan** | Must Have | Use `import.meta.glob('/tokens/**/*.json')`. |
| **Path-to-Tree Parser** | Must Have | Convert flat path strings into recursive `FileNode` objects. |
| **Global/Client Separation** | Must Have | Preserve the top-level grouping logic. |
| **Icon Mapping** | Should Have | Use `LuFileJson` for all `.json` files. |
| **Empty State Handling** | Could Have | Handle cases where no tokens are found. |

## 5. Technical Approach 🏗️

1. **New Utility:** Create `src/utils/fs-scanner.ts` to execute the glob and build the tree.
2. **Refactor `path-tree.ts`:** Deprecate `generateGlobalTree` in favor of the dynamic scanner.
3. **Sidebar Integration:** Update `FileExplorer.tsx` to use the dynamic tree as the default state for the "Primitives" and "Explorer" views.
4. **Path Normalization:** Ensure paths match the expected format for `onSelect` to keep the viewer functional.

## 6. Success Criteria ✅

- [ ] FileExplorer displays 100% of JSON files present in the `tokens/` directory.
- [ ] Folder structure in UI exactly matches the directory structure on disk.
- [ ] Clicking a dynamically discovered file updates the "Active Path" correctly.

## 7. Estimated Timeline ⏳

1-2 Days (Core implementation + UI Validation).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/055-S1-IDEA-dynamic-token-file-mirror.md` to create detailed specification.
