# 📋 SPEC: Token Table Optimization (Data Grid)

**ID:** 056
**Type:** SPEC
**Slug:** token-table-optimization
**Status:** DRAFT

---

## 1. Goal 🎯

Refactor `src/components/docs/TokenTable.tsx` into a high-density interactive data grid with custom sorting and optimized column layouts.

## 2. Lock 2: Schema & Interfaces 🔒

### Sort Configuration
```typescript
type SortKey = 'name' | 'type' | 'sourceFile' | 'value';
type SortDirection = 'asc' | 'desc';

interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}
```

## 3. Layout Architecture 🏗️

The table will use a 5-column **Fixed Grid Strategy**:

| Column | Width | Content |
| :--- | :--- | :--- |
| **Identity** | 30% | Swatch (inline) + Name + Type Badge |
| **Value & Ref** | 25% | Terminal Value + Raw Reference Path |
| **Lineage** | 20% | Upstream/Aliases chips |
| **Source** | 10% | File Badge |
| **Usage** | 15% | CSS/JS Copy Buttons (Side-by-side or Stacked) |

### Interactive States
- **Hover:** Highlight row and show action buttons if hidden.
- **Sort:** Header clicks toggle between `asc` -> `desc` -> `none`.

## 4. Technical Logic 🧠

### Sorting Strategy
- **Text Fields:** Standard locale compare.
- **Value Fields:** Stringify if object/number then compare.
- **Source File:** Compare by filename string.

### Performance
- Use `useMemo` for the sorted result to prevent expensive re-calculates during search re-renders.

## 5. User Stories 👤

- **As a Developer,** I want to sort tokens by name so I can quickly see all variations of `color.blue`.
- **As a Designer,** I want to see the Swatch immediately next to the name so I have instant visual confirmation of the token I'm inspecting.

---

**Lock 1 Applied:** Context anchored to `TokenTable.tsx`.
**Lock 2 Applied:** Defined sorting types and layout proportions before logic.
