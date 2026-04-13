# 🔨 BUILD: Shadowing-Aware Token Resolution

**ID:** 085
**Type:** BUILD
**Slug:** shadowing-aware-token-resolution
**Status:** DRAFT
**Parent SPEC:** [085-S2-SPEC-shadowing-aware-token-resolution.md](./085-S2-SPEC-shadowing-aware-token-resolution.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/utils/token-graph.ts`: Primary logic for map building and resolution.
- **Current State:**
    - `nameMap` is a single-value map.
    - `resolveTerminalValue` and `resolveTerminalType` assume single-value map lookups.
    - `getUpstreamLineage` also assumes single-value map lookups.

## 2. Task List 📋

### Phase 1: Map Architecture Refactor (`src/utils/token-graph.ts`)
- [ ] **Task 1.1: Multi-Value `nameMap`.** Change initialization and population of `nameMap` to support arrays.
- [ ] **Task 1.2: Priority Sorting.** Ensure candidates for a name are sorted by their `sourceFile` priority.

### Phase 2: Resolution Logic Refactor (`src/utils/token-graph.ts`)
- [ ] **Task 2.1: Update `resolveTerminalType`.** Change lookup to skip current token.
- [ ] **Task 2.2: Update `resolveTerminalValue`.** Change lookup to skip current token.
- [ ] **Task 2.3: Update `getUpstreamLineage`.** Change lookup to skip current token.

### Phase 3: Validation & Exit
- [ ] **Task 3.1: Verify Swatches.** Confirm `{color.blue.600}` now resolves to hex.
- [ ] **Task 3.2: Strategic Reflection.** Document findings on shadowing patterns.

## 3. Detailed Execution Steps

### Step 1.1: `nameMap` Refactor
```typescript
const nameMap = new Map<string, TokenDoc[]>();
tokens.forEach(t => {
  const name = t.name || t.id;
  if (!nameMap.has(name)) nameMap.set(name, []);
  nameMap.get(name)!.push(t);
});
// Sort each list by priority
nameMap.forEach(list => {
  list.sort((a, b) => getPriority(b.sourceFile) - getPriority(a.sourceFile));
});
```

---

**Next:** Generate S4-HANDOFF.
