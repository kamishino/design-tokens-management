# 📋 SPEC: Reference Swatch Restoration

**ID:** 075
**Type:** SPEC
**Slug:** reference-swatch-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Refactor the token graph resolution logic to support name-based lookups with foundation priority, ensuring all alias tokens correctly resolve to terminal values for swatch rendering.

## 2. Lock 2: Logic Schema 🔒

### The Double-Map Resolution Strategy
We will maintain two separate lookup maps during the enrichment phase:

1. **`idMap` (Map<string, TokenDoc>):** Keyed by `token.id` (Composite). Used for building physical relationships (Dependents/Lineage).
2. **`nameMap` (Map<string, TokenDoc>):** Keyed by `token.name` (Raw Name). Used for value resolution (`{name}` -> value).

### Hierarchy Priority (Loading Order)
To ensure the correct token "wins" in the `nameMap`, we will sort the tokens before building the map:
1. **Priority 1:** Global Base (Foundation)
2. **Priority 2:** Global Alias (Semantic)
3. **Priority 3:** Client Overrides (Specific)

*Higher priority tokens overwrite the same name in the Map.*

## 3. Interaction Architecture 🏗️

### A. Graph Enrichment (`enrichTokensWithLineage`)
1. Build `idMap` from all tokens.
2. Build `nameMap` with the loading order: Global Base -> Global Alias -> Client.
3. Calculate `dependents` using `idMap` (Lineage needs exact paths).
4. Calculate `resolvedValue` using `nameMap` (References use raw names).

### B. Recursive Resolution (`resolveTerminalValue`)
Update the function signature to accept the `nameMap`:
```typescript
export const resolveTerminalValue = (
  token: TokenDoc, 
  nameMap: Map<string, TokenDoc>, 
  depth = 0
): any => { ... }
```

## 4. Technical Strategy 🏗️

- **ID Formatting:** references in `TokenDoc` are raw strings like `color.blue.500`. The `nameMap` keys will match these strings exactly.
- **Circular Check:** Maintain the existing `depth > 10` guard to prevent infinite loops in broken reference chains.
- **Type Safety:** Ensure `resolvedValue` remains `any` to support colors, spacing (numbers), and objects (shadows).

---

**Lock 1 Applied:** Context anchored to the ID vs Name mismatch in the current graph utilities.
**Lock 2 Applied:** Defined the Double-Map architecture before implementation.
