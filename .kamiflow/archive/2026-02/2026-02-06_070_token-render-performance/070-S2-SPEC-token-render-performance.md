# 📋 SPEC: Performance Overhaul: Memoized Token Rendering

**ID:** 070
**Type:** SPEC
**Slug:** token-render-performance
**Status:** DRAFT

---

## 1. Goal 🎯

Eliminate UI lag during mode switching and token interaction by implementing granular component memoization and stable callback references.

## 2. Lock 2: Schema & Interfaces 🔒

### `TokenRow` Props
We will extract the row into a memoized component.

```typescript
interface TokenRowProps {
  token: TokenDoc;
  editMode: boolean;
  showSource: boolean;
  onJump?: (id: string) => void;
  onHover?: (token: TokenDoc | null, pos: { x: number, y: number } | null) => void;
  onEdit?: (token: TokenDoc) => void;
  onDelete?: (token: TokenDoc) => void;
}
```

### Memoization Strategy
- **Row Level:** `React.memo(TokenRow, (prev, next) => ...)`
  - Check if `prev.token === next.token`
  - Check if `prev.editMode === next.editMode`
  - Check if `prev.showSource === next.showSource`
- **Parent Level:** All handlers passed from `TokenViewer` to `TokenTable` must be wrapped in `useCallback`.

## 3. Component Architecture 🏗️

### A. `TokenTable.tsx` (Container)
- Responsible for headers, sorting, and the main list loop.
- Wraps the `sortedTokens.map` to render `TokenRow` instead of raw `Table.Row`.

### B. `TokenRow` (Isolated Unit)
- Contains all cells for a single token.
- Handles internal hover logic.
- Renders either `CopyButton` or `ActionButtons` based on `editMode`.

## 4. Technical Strategy 🏗️

1. **Callback Stability:** In `TokenViewer.tsx`, ensure `handleJump`, `handleHover`, `handleEdit`, and `handleDelete` have stable references using `useCallback`.
2. **Component Extraction:** Move the `Table.Row` logic into a new `TokenRow` component (defined in the same file or a new one).
3. **Optimized Comparison:** Use a shallow comparison for the `memo` wrapper. Since `token` is an object from `globalTokens`, ensure the `useGlobalTokens` hook doesn't recreate the entire array on every render if the data hasn't changed.
4. **Mouse Events:** Throttle or debounce `onMouseMove` if necessary, though memoizing the row should already prevent the parent from re-rendering on every move.

---

**Lock 1 Applied:** Context anchored to existing `TokenTable` and `TokenViewer` implementations.
**Lock 2 Applied:** Defined the `TokenRow` interface and memoization logic before refactoring.
