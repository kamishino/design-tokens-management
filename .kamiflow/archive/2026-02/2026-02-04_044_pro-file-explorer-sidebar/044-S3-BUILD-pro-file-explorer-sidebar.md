# 🔨 BUILD PLAN: Pro File Explorer Sidebar

**ID:** 044
**Type:** BUILD
**Slug:** pro-file-explorer-sidebar
**Parent:** 044-S2-SPEC-pro-file-explorer-sidebar.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Main entry point, currently uses a Header-based Project Select and Tabs for context switching.
  - `src/hooks/useTokenLoader.ts`: Injects CSS files based on path strings.
  - `public/tokens/manifest.json`: Flat mapping of project keys to physical paths.
- **Key Discovery:** The system currently relies on a `selectedProject` string key. Moving to a Sidebar requires translating Tree Node clicks into these manifest keys while maintaining the underlying CSS loading logic.
- **Side-Effect Risk:** **Medium** - Switching from `VStack` to `HStack` layout will impact responsive behavior and sticky positioning of the ToC (Table of Contents) and Header.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Path-to-Tree transformation logic (`mapManifestToTree`) is prone to errors with nested paths and needs to be verified with unit tests.

---

## 🎯 RISK & STRATEGY

### Risk Score: 14/30 (MEDIUM)

- **Data Loss Risk:** 0 - No modification to source token data.
- **Breaking Changes:** 6 - Fundamentally changes the navigation model and main layout.
- **Blast Radius:** 8 - Affects the core Explorer experience for all users.

### ⚡ Execution Strategy

- **Phase 1 (Foundation):** Build the Tree utility and unit tests.
- **Phase 2 (Components):** Develop recursive `FileTreeNode` and `FileExplorer` container.
- **Phase 3 (Integration):** Refactor `TokenViewer` layout to dual-column and sync sidebar state with manifest loading.

---

## 🔨 Implementation Task List

### Phase 1: Foundation & Data 🧱

- [ ] **Task 1.1: Implement Tree Transformation Utility**
  - **Goal:** Convert flat manifest into a nested object structure.
  - **Files:** `src/utils/path-tree.ts` (New)
  - **TDD:** `src/utils/path-tree.test.ts`
  - **Action:** 
    - Create `mapManifestToTree(manifest: any)` using recursion/reduce.
    - Create `generateGlobalTree()` for the `tokens/global/` physical structure.

### Phase 2: Sidebar Components 📂

- [ ] **Task 2.1: Create FileTreeNode Component**
  - **Goal:** Render a single line in the tree (Folder or File).
  - **Files:** `src/components/explorer/FileTreeNode.tsx` (New)
  - **Action:** Implement recursive rendering with `LuFolder` and `LuFileJson` icons.
- [ ] **Task 2.2: Create FileExplorer Component**
  - **Goal:** Manage expanded/collapsed states and render the tree based on context.
  - **Files:** `src/components/explorer/FileExplorer.tsx` (New)
  - **Action:** Handle switching between "Global" and "Projects" trees.

### Phase 3: Layout Integration 🏗️

- [ ] **Task 3.1: Refactor TokenViewer Layout**
  - **Goal:** Implement the dual-column layout.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Anchor:** `return (<VStack ...> ... </VStack>)`
  - **Action:** 
    - Wrap main content in an `HStack`.
    - Place `FileExplorer` in the left column (minW="260px").
    - Remove the old `Target:` dropdown from the Header.
- [ ] **Task 3.2: Sync Sidebar with Token Loader**
  - **Goal:** Connect tree node clicks to the token loading logic.
  - **Action:** Map node selections to `onProjectChange` events.

### Phase 4: Quality Gate & Validation ✨

- [ ] **Task 4.0: Execute Validation Loop** (MANDATORY)
  - **Protocol:** Follow `@.gemini/rules/flow-validation.md`
- [ ] **Task 4.1: Module Size Validation** (< 300 lines)
- [ ] **Task 4.2: Git Commit**

---

## 💡 Skill Opportunities
- **Pattern:** Recursive Tree UI
- **Suggested Skill:** `kamiflow-ui-treeview`
- **Pattern:** Path Parsing Logic
- **Suggested Skill:** `kamiflow-path-utils`
