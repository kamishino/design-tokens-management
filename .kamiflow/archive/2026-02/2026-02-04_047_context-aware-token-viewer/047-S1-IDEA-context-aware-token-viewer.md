# 💡 IDEA: Context-Aware Token Viewer

**ID:** 047
**Type:** IDEA
**Slug:** context-aware-token-viewer
**Status:** APPROVED
**Chosen Option:** Option B (The Context-Aware Viewer)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/utils/token-grouping.ts`: Uses `sourceFile` (filename only) as Category ID.
- `src/utils/path-tree.ts`: Global tree uses full paths (`global/base/colors.json`) as Node ID.
- `src/components/TokenViewer.tsx`: The main orchestrator receiving `selectedProject`.

✅ **Functions Verified:**
- `groupTokensByFile`: Confirmed it returns `FileCategory[]` with simple filename IDs.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Make the Main Viewer intelligent and adaptive. When a user selects a Project, the viewer displays the full token landscape with project-specific CSS injection. When a user selects a specific JSON file, the viewer enters "Focus Mode", narrowing the display to exactly that file's content for rapid reference.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current disconnect stems from an ID mismatch between the Sidebar (full path) and the Token Categories (filename). Additionally, the viewer lacks logic to filter by specific files, leading to a static display that ignores sidebar selections.
- **Why this option?** Option B solves the ambiguity. It clearly distinguishes between "Working on a Project" and "Referencing a Primitive". It provides visual feedback (Breadcrumbs/Focus Badge) so the user always knows their current context.

## 3. Core Problem 🚩

- **Data Disconnection:** Clicking a JSON file in the sidebar does not filter the main content.
- **ID Mismatch:** Sidebar uses `global/base/colors.json` while Categories use `colors.json`.
- **UI Stagnation:** The viewer always shows all primitives regardless of what is selected.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Focus Mode Filtering** | Must Have | Filter `categories` if `selectedProject` ends with `.json` |
| **Contextual Header** | Must Have | Show breadcrumbs or "Focused on [File]" status |
| **Project CSS Sync** | Must Have | Ensure `useTokenLoader` receives correct path for Projects |
| **Focus Reset Action** | Must Have | "Show All" button to clear focus and see all tokens |
| **ID Harmonization** | Should Have | Use logic to match full-path IDs with filename-based Category IDs |

## 5. Technical Approach 🏗️

- **Smart Selection Logic:** In `TokenViewer.tsx`, derive `displayCategories` by checking if `selectedProject` contains the `category.id`.
- **UI Implementation:** Prepend a `HStack` breadcrumb area above the Accordion list.
- **Prop Synchronization:** Ensure `onProjectChange` correctly handles both Project Keys and physical File Paths.

## 6. Success Criteria ✅

- [ ] Selecting `global/base/colors.json` filters the list to only show the "Colors" accordion.
- [ ] Selecting a project (e.g., `brand-a/app-1`) allows seeing all tokens with proper CSS injection.
- [ ] UI clearly indicates when "Focus Mode" is active.

## 7. Estimated Timeline ⏳

- 1 Day.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/047-S1-IDEA-context-aware-token-viewer.md` to design the filtering logic.
