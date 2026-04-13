# 🏭 SPECIFICATION: Loop-Free State Architecture

**ID:** 012
**Type:** SPEC
**Slug:** loop-free-state-architecture
**Parent:** 012-S1-IDEA-loop-free-state-architecture.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a robust Design Token Engine. Ensure state stability and eliminate recursive update bugs.
- **Core Painkiller:** Solving the "Maximum update depth exceeded" crash which makes the Typography Visualizer unusable.

## 1. User Stories 👤

- **Story:** As a **UI Developer**, I want a **stable state manager** so that I can update multiple tokens simultaneously without triggering infinite render loops.
  - _Acceptance:_ The dashboard remains stable (no console errors) during complex token updates like re-calculating an entire typography scale.
- **Story:** As a **Designer**, I want **debounced history recording** so that my Undo/Redo stack doesn't get cluttered with every single pixel of a slider drag.
  - _Acceptance:_ Dragging a slider for 5 seconds only creates one history entry after the user stops dragging for 500ms.
- **Story:** As a **Power User**, I want my **playground state to be persistent** so that I can pick up where I left off after a browser refresh.
  - _Acceptance:_ The `useReducer` state is successfully hydrated from and synced to `localStorage`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Reducer State Model
export interface PlaygroundState {
  overrides: Record<string, string | number>;
  history: HistoryEntry[];
  currentIndex: number;
}

export interface HistoryEntry {
  overrides: Record<string, string | number>;
  label: string;
  timestamp: string;
}

// 2. Action Types
export type PlaygroundAction = 
  | { type: 'SET_OVERRIDES', payload: Record<string, string | number>, label?: string }
  | { type: 'PUSH_HISTORY', label: string }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'RESET' }
  | { type: 'HYDRATE', payload: Partial<PlaygroundState> };
```

## 3. API Signatures & Interfaces 🔌

- **Reducer Function:** `playgroundReducer(state: PlaygroundState, action: PlaygroundAction): PlaygroundState`
- **Hook:** `usePersistentPlayground()`
  - Returns: `{ state, update, undo, redo, reset, canUndo, canRedo }`
  - *Stability Note:* The `update` function will be a stable wrapper around `dispatch`.
- **Utility:** `useDebounce(value: any, delay: number)` or internal `useEffect` with timeout.

## 4. Business Logic & Workflows 🧠

1.  **Atomic Updates:**
    - `SET_OVERRIDES` only updates the `overrides` map. It does NOT touch history. This allows for "transient" updates (e.g., during slider drag).
2.  **History Checkpointing:**
    - A separate `useEffect` monitors `state.overrides`.
    - It uses a timer (500ms). When the timer expires, it dispatches `PUSH_HISTORY`.
    - This creates a "checkpoint" in the history stack.
3.  **Undo/Redo logic:**
    - `UNDO`: Decrement `currentIndex`, set `overrides` from `history[currentIndex - 1]`.
    - `REDO`: Increment `currentIndex`, set `overrides` from `history[currentIndex + 1]`.
    - If `SET_OVERRIDES` is called when `currentIndex` is not at the end, the "future" history is cleared (standard behavior).
4.  **Storage Sync:**
    - `useEffect` watches `state` and writes `JSON.stringify(state)` to `localStorage`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Loop Prevention:** Trigger `update` inside a component's `useEffect` -> Verify only 1 re-render occurs.
- **TC-2: Transient vs Persistent:** Call `update` rapidly 10 times -> `overrides` should reflect 10th call, but `history.length` should only increase by 1 after the delay.
- **TC-3: Undo Integrity:** Push A, then B -> Undo -> `overrides` should be A.

### Assertion Strategy
- **Unit Tests:** Refactor `usePersistentPlayground.test.ts` to verify the new reducer-based logic.
- **Console Audit:** Confirm no "Maximum update depth" warnings appear in the logs.

## 5. UI/UX Specifications 🎨

- **No visible UI changes**, but the interaction feel should be significantly "lighter" and more responsive due to off-loading state heavy-lifting to the reducer.

## 6. Integration Points 🔗

- **App.tsx:** Stays as the primary consumer of the hook.
- **TypographyVisualizer:** Will receive the stable `updateOverride` callback.

## 7. Non-Goals & Constraints ⛔

- **No migration of existing localStorage data:** It's okay to clear old history if the format changed significantly for this architectural fix.

## 8. Open Questions ❓

- Should we use a library like `use-immer` for the reducer?
    - *Decision:* Stick to native React `useReducer` to keep dependencies minimal, as the state structure is shallow enough.
