# 🔨 BUILD PLAN: Activity Bar IDE Layout

**ID:** 046
**Type:** BUILD
**Slug:** activity-bar-ide-layout
**Parent:** 046-S2-SPEC-activity-bar-ide-layout.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: The main container component using `HStack` to arrange the sidebar and workspace.
  - `src/components/explorer/FileExplorer.tsx`: Currently contains internal `Tabs` logic for switching between Projects and Global contexts.
- **Key Discovery:** The `HStack` root layout in `TokenViewer` makes it very easy to prepend an `ActivityBar` column. The main logic change will be lifting the `context` state from `FileExplorer` up to `TokenViewer` so the Activity Bar can control it.
- **Side-Effect Risk:** **Medium** - Changing the global layout structure may affect scroll behavior and viewport height (`h="100vh"`) calculations. Lifting state might cause unnecessary re-renders if components aren't optimized with `memo`.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Testing the panel switching logic is critical to ensure that clicking the Globe icon correctly updates the sidebar to "Global Primitives" without losing the active project state in the main viewer.

---

## 🎯 RISK & STRATEGY

### Risk Score: 14/30 (MEDIUM)

- **Data Loss Risk:** 0 - No impact on source JSON/CSS data.
- **Breaking Changes:** 6 - Changes the prop signature of the `FileExplorer` component.
- **Blast Radius:** 8 - Affects the primary navigation experience across the entire app.

### ⚡ Execution Strategy

- **Phase 1 (Components):** Build the `ActivityBar` component and define its item configuration.
- **Phase 2 (State Management):** Implement a centralized hook/state in `TokenViewer` to manage the active sidebar panel with persistence.
- **Phase 3 (Integration):** Refactor `TokenViewer` into a 3-column layout and clean up the old tab-based navigation inside the sidebar.

---

## 🔨 Implementation Task List

### Phase 1: Activity Bar & Primitives 🧱

- [ ] **Task 1.1: Create ActivityBar Component**
  - **Goal:** Build the vertical dock for main navigation.
  - **Files:** `src/components/explorer/ActivityBar.tsx` (New)
  - **Action:** 
    - Define items: Explorer (`LuFiles`), Primitives (`LuGlobe`), Search (`LuSearch`), Settings (`LuSettings`).
    - Implement a 48px wide `VStack` with `bg="gray.900"`.
    - Add a 2px vertical blue line indicator for the active item.
- [ ] **Task 1.2: Update Shared Types**
  - **Goal:** Standardize sidebar panel identifiers.
  - **Files:** `src/schemas/manifest.ts`
  - **Action:** Add `export type SidebarPanelId = 'explorer' | 'primitives' | 'search' | 'settings';`.

### Phase 2: State Lifting & Refactoring 🧠

- [ ] **Task 2.1: Refactor FileExplorer to be Context-Aware**
  - **Goal:** Remove internal tabs and rely on props.
  - **Files:** `src/components/explorer/FileExplorer.tsx`
  - **Action:** 
    - Accept `context: SidebarPanelId` as a prop.
    - Remove the `Tabs.Root` component.
    - Update the tree generation logic (`useMemo`) to depend on the new `context` prop.
- [ ] **Task 2.2: Centralize Layout State**
  - **Goal:** Manage the active panel in the main view.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** Implement `activePanel` state with `localStorage` persistence.

### Phase 3: Layout Integration 🎨

- [ ] **Task 3.1: Implement 3-Column Layout**
  - **Goal:** Finalize the IDE-style interface.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Anchor:** `return (<HStack ...> ... </HStack>)`
  - **Action:** 
    - Prepend `ActivityBar` to the `HStack`.
    - Conditionally render sidebar content or placeholder panels (Search/Settings).
    - Ensure sidebar header text updates based on `activePanel`.
- [ ] **Task 3.2: Keyboard Shortcuts**
  - **Goal:** Professional shortcuts for navigation.
  - **Action:** Add `useEffect` listeners for `Ctrl+Shift+E` (Explorer) and `Ctrl+Shift+G` (Global).

### Phase 4: Quality Gate & Validation ✨

- [ ] **Task 4.0: Execute Validation Loop** (MANDATORY)
  - **Protocol:** Follow `@.gemini/rules/flow-validation.md`
- [ ] **Task 4.1: Module Size Validation** (< 300 lines)
- [ ] **Task 4.2: Git Commit**

---

## 💡 Skill Opportunities
- **Pattern:** Activity Bar Navigation
- **Suggested Skill:** `kamiflow-ui-dock`
- **Pattern:** Multi-Column Layout Persistence
- **Suggested Skill:** `kamiflow-layout-state`
