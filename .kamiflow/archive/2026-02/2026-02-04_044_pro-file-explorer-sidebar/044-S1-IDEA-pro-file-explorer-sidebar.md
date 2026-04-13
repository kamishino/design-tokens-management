# 💡 IDEA: Pro File Explorer Sidebar

**ID:** 044
**Type:** IDEA
**Slug:** pro-file-explorer-sidebar
**Status:** APPROVED
**Chosen Option:** Option B (The Pro Explorer)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `tokens/clients/`: Physical structure exists (brand-a, brand-b, projects).
- `src/components/TokenViewer.tsx`: Currently handles global/project switching via Tabs and Select.
- `public/tokens/manifest.json`: Contains project paths but needs to be mapped to a Tree structure.

✅ **Functions Verified:**
- `onProjectChange` @ `TokenViewer.tsx`

⚠️ **Dependencies Verified:**
- `Chakra UI v3` (Active)
- `react-icons/lu` (Used for UI icons)

⚠️ **Assumptions Made:**
- A sidebar will require a fundamental shift in the `TokenViewer` layout from a centered view to a dual-column layout.
- The 100% physical mapping includes showing `.json` files inside folders like they appear in VS Code.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Implement a high-fidelity File Explorer sidebar that mirrors the project's physical folder structure (`tokens/clients` and `tokens/global`). This sidebar will replace the simplified dropdowns with a VS Code-like tree view, allowing designers to navigate complex multi-client architectures with intuitive expand/collapse interactions.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Current UI obscures the 3-level hierarchy (Clients > Brands > Projects). Users find it hard to understand where they are. Global primitives compete for attention with specific project tokens.
- **Why this option?** Option B provides a robust, scalable navigation model. By mimicking a standard IDE (VS Code), we reduce the learning curve and provide a clear mental model of the physical token storage. Separating Global vs Projects into top-level context tabs solves the visual clutter.

## 3. Core Problem 🚩

- **Flat Navigation:** Dropdowns and simple tabs don't scale when Client/Project counts grow.
- **Context Confusion:** Difficult to distinguish between Global "Sources of Truth" and Project-specific "Overrides".
- **Visual Disconnect:** The UI doesn't reflect the physical folder structure, making debugging paths difficult for technical users.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Dual-Column Layout** | Must Have | Persistent 260px sidebar on the left |
| **Recursive Tree View** | Must Have | Support for unlimited nested folders with LuFolder/LuFile icons |
| **Context Switcher** | Must Have | Top-level toggle between "Global Primitives" and "Client Projects" |
| **Physical Path Sync** | Must Have | Tree nodes must map 1:1 to `tokens/` directories |
| **Active Highlighting** | Must Have | Clearly highlight the currently selected Project/File |
| **Sidebar Persistence** | Should Have | Remember expanded folders in `localStorage` |

## 5. Technical Approach 🏗️

- **Tree Logic:** Implement a recursive `FileTreeNode` component that accepts a nested JSON object.
- **Data Transformation:** Create a utility `mapManifestToTree(manifest)` to convert the flat `manifest.json` into a hierarchical structure.
- **State Management:** Use a centralized `activePath` state in `TokenViewer` to control both the Sidebar selection and the Main Content loading.
- **Styling:** Use Chakra UI `VStack` and `HStack` with hover-intent states for a dense, professional IDE feel.

## 6. Success Criteria ✅

- [ ] Users can browse `brand-a > projects > app-1` through nested folders in the sidebar.
- [ ] Switching to the "Global" tab updates the sidebar to show `alias`, `base`, and `generated` folders.
- [ ] Clicking a "File" node loads the corresponding tokens into the main viewer.
- [ ] The layout remains responsive and stable during folder expand/collapse.

## 7. Estimated Timeline ⏳

- 2-4 Days (1 day for layout/logic, 1-2 days for tree component and data mapping).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/044-S1-IDEA-pro-file-explorer-sidebar.md` to create detailed specification.
