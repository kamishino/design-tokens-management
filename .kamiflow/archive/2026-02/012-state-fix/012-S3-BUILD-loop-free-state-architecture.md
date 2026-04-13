# 🔨 BUILD PLAN: Loop-Free State Architecture

**ID:** 012
**Type:** BUILD
**Slug:** loop-free-state-architecture
**Parent:** 012-S2-SPEC-loop-free-state-architecture.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/hooks/usePersistentPlayground.ts`: Current implementation using multiple `useState`.
    - `src/components/visualizers/TypographyVisualizer.tsx`: Calls `onUpdate` inside `useEffect`.
- **Performance Leak:** The current `updateOverride` is recreated on every history change because it depends on the `history` state itself.
- **Risks:** The `usePersistentPlayground` hook is used in `App.tsx` and passed down. Changing its return structure or behavior requires careful coordination.

## 1. Reducer Definition Phase 🧠

- [ ] **Task 1.1: Define Reducer & Action Types**
  - **File:** `src/hooks/usePersistentPlayground.ts` (Keep it in one file for now as it's < 300 lines).
  - **Action:** Move interfaces `PlaygroundState`, `HistoryEntry`, and `PlaygroundAction` from SPEC to code.
  - **Logic:** Implement `playgroundReducer` with immutable update patterns.
  - **Verification:** Unit tests for the reducer function.

## 2. Hook Refactoring Phase (TDD) 🛠️

- [ ] **Task 2.1: Implement useReducer in Hook**
  - **File:** `src/hooks/usePersistentPlayground.ts`
  - **Action:** 
    - Replace `useState` with `useReducer`.
    - Provide a stable `updateOverride` using `dispatch`.
    - Implement `UNDO`, `REDO`, `RESET` via dispatch.
  - **Verification:** `npm test` (with updated test cases).

- [ ] **Task 2.2: Add Debounced History Checkpoint**
  - **Logic:** Use a `useEffect` inside the hook that watches `state.overrides` and dispatches `PUSH_HISTORY` after a 500ms timeout.
  - **Verification:** Rapid slider movement does not immediately fill history.

## 3. Integration & Stability Phase 🧩

- [ ] **Task 3.1: Component Cleanup**
  - **File:** `src/components/visualizers/TypographyVisualizer.tsx`
  - **Action:** Ensure `useEffect` dependencies are correct and verify it no longer loops.
  - **File:** `src/components/visualizers/GridLayoutVisualizer.tsx`
  - **Action:** Similar check for the Grid visualizer.

- [ ] **Task 3.2: Keyboard Shortcut Sync**
  - **File:** `src/App.tsx`
  - **Action:** Verify shortcuts still call `undo()` and `redo()` correctly.

## 4. Verification Phase ✅

- [ ] **Task 4.1: Loop Audit**
  - **Action:** Open Typography tab and move sliders rapidly.
  - **Verification:** No console warnings, no "Maximum update depth exceeded".

- [ ] **Task 4.2: Persistence Check**
  - **Action:** Change a color -> Wait 1s -> Refresh page.
  - **Verification:** Color is still there.
