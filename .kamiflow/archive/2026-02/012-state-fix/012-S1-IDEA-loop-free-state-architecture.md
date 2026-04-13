# 💡 IDEA: Loop-Free State Architecture

**ID:** 012
**Type:** IDEA
**Slug:** loop-free-state-architecture
**Status:** APPROVED
**Chosen Option:** Option B (The State Fortress)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/hooks/usePersistentPlayground.ts` (Confirmed illegal state updates inside `setOverrides`).
    - `src/components/visualizers/TypographyVisualizer.tsx` (Confirmed infinite loop dependency on `onUpdate`).
    - `package.json` (Exists).

- **✅ Tech Stack Confirmation:**
    - **State Management:** React `useReducer` (Standard hook).
    - **Optimization:** Debouncing for history persistence.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Refactoring to `useReducer` might temporarily break Undo/Redo if not mapped carefully.
    - **Mitigation:** Use a TDD approach by updating existing tests before implementing logic.
    - **Assumption:** User wants `localStorage` to always reflect the current `currentIndex` state.

---

## 1. The Vision 👁️

Stabilize the **Design Token Engine** by implementing a robust, loop-free state architecture. We will move away from fragmented `useState` calls that trigger recursive updates and adopt a unified **`useReducer`** pattern. This ensures that every action (Update, Undo, Redo) is atomic, predictable, and free from the "Maximum update depth exceeded" error. We will also add an "Intelligence Layer" that debounces history recording, preventing the system from being overwhelmed by rapid design tweaks.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current crash is caused by two anti-patterns: calling multiple state setters within a functional update and creating unstable callbacks that trigger `useEffect` loops.
- **Why Option B?** It solves both issues fundamentally. `useReducer` provides a stable `dispatch` function that doesn't change between renders, effectively killing the infinite loop at its source while providing a cleaner foundation for the complex Undo/Redo logic.

## 3. Core Problem 🚩

- **Infinite Update Loop:** Component A calls Hook -> Hook updates state -> Hook recreates callback -> Component A re-runs `useEffect` -> Loop.
- **State Inconsistency:** Managing `history` and `overrides` in separate `useState` calls leads to race conditions and "Illegal Update" warnings.
- **History Pollution:** Rapid slider movement creates hundreds of near-identical history states, making Undo/Redo practically useless.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Unified Reducer** | **Must Have** | Gộp `overrides`, `history`, `index` vào một reducer duy nhất. |
| **Stable Dispatch** | **Must Have** | Đảm bảo `onUpdate` không bao giờ thay đổi identity giữa các render. |
| **Debounced History** | **Must Have** | Chỉ lưu trạng thái vào History sau 500ms ngừng thao tác. |
| **LocalStorage Sync** | **Must Have** | Tự động đồng bộ state cuối cùng vào browser storage. |
| **Keyboard Shortcut Fix**| **Should Have** | Đảm bảo Ctrl+Z/Y hoạt động mượt mà với reducer mới. |

## 5. Technical Approach 🏗️

1.  **Reducer Definition:** Define actions: `UPDATE_TOKEN`, `UNDO`, `REDO`, `RESET`, `SYNC_STORAGE`.
2.  **Stable Hook:** Refactor `usePersistentPlayground.ts` to use `useReducer`.
3.  **Debounce Logic:** Use a `useEffect` or `useMemo` based debounce to trigger history pushes only when changes stabilize.
4.  **Component Refactor:** Simplify `TypographyVisualizer` and `GridLayoutVisualizer` to use the stable `updateOverride` callback.
5.  **Validation:** Run the app in `Strict Mode` to confirm zero warnings.

## 6. Success Criteria ✅

- [ ] Console is free from "Maximum update depth exceeded" errors.
- [ ] Typography scale updates smoothly at 60fps when dragging sliders.
- [ ] Undo/Redo works correctly across 20+ steps.
- [ ] Playground state persists after full page refresh.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/012-S1-IDEA-loop-free-state-architecture.md` to create detailed specification.
