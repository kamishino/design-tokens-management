# 💡 IDEA: Path Standardized Token Viewer (Visibility Fix)

**ID:** 061
**Type:** IDEA
**Slug:** path-standardization-fix
**Status:** APPROVED
**Chosen Option:** Option A (The Path Standardizer)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/utils/fs-scanner.ts`: Identified as the source of sidebar IDs (currently missing leading slash).
- `src/App.tsx`: Initial `selectedProject` state currently defaults to the first manifest project.
- `src/components/TokenViewer.tsx`: Filtering logic uses strict `===` which fails due to slash mismatch.

✅ **Functions Verified:**
- `getDynamicTokenTree`: Confirmed `id` construction is `parts.slice(0, index + 1).join('/')`, missing the root slash.
- `useGlobalTokens`: Fetches using `/tokens/...`, creating the ID mismatch.

⚠️ **Assumptions Made:**
- Standardizing everything to absolute paths starting with `/` will resolve the filtering logic immediately.
- Defaulting to `All Global Tokens` on startup provides a better documentation-first experience.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Resolve the visibility bug by establishing a project-wide **Absolute Path Standard** for Design Tokens. By ensuring every ID in the sidebar, data loader, and viewer starts with `/tokens/`, we fix the broken filtering logic and ensure that clicking any file (Global or Project) instantly displays its tokens in the Data Grid.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You confirmed that tokens were invisible regardless of the file clicked. Investigation revealed a "Leading Slash Mismatch"—the sidebar used `tokens/...` while the data loader used `/tokens/...`.
- **Why this option?** Option A is the cleanest architectural fix. It doesn't rely on "fuzzy" matching or slash-stripping during every render; instead, it anchors the data to a single canonical path format that works across all components.

## 3. Core Problem 🚩

- **Zero Visibility:** The `TokenTable` is empty because `selectedProject` (sidebar) and `cat.id` (data) never match.
- **Initial Load Confusion:** The app defaults to a CSS project path on startup, but because we migrated to specific JSON files, it shows nothing until manually navigated.
- **Inconsistent Identification:** Components refer to the same file using different string formats.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Absolute ID Standard** | Must Have | Force all `FileNode.id` to start with `/`. |
| **Startup Reset** | Must Have | Default `selectedProject` to `''` in `App.tsx`. |
| **Strict Filter Validation**| Must Have | Ensure `TokenViewer` filtering logic remains strict and stable. |
| **Path Normalization** | Should Have | Use a utility to ensure no double-slashes occur. |

## 5. Technical Approach 🏗️

1. **Scanner Update:** Modify `src/utils/fs-scanner.ts` to prepend `/` to all generated `id` fields.
2. **App State Update:** In `src/App.tsx`, change initial `selectedProject` from the first project to an empty string.
3. **Viewer Alignment:** Ensure `TokenViewer` correctly handles the empty string state by showing `displayCategories` (all tokens) as the default.
4. **Linkage Fix:** Ensure "Jump to Source" logic in `TokenTable` uses the absolute path format.

## 6. Success Criteria ✅

- [ ] App loads with "All Global Tokens" visible by default.
- [ ] Clicking a specific JSON file in the sidebar (e.g. `brand-a/colors.json`) shows its tokens.
- [ ] The "Active Path" in the header correctly starts with `/tokens/`.

## 7. Estimated Timeline ⏳

0.5 Days (Logic Alignment).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/061-S1-IDEA-path-standardization-fix.md` to create detailed specification.
