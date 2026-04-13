# 🔨 BUILD: Fix Reference Swatch Display

**ID:** 084
**Type:** BUILD
**Slug:** fix-reference-swatch-display
**Status:** DRAFT
**Parent SPEC:** [084-S2-SPEC-fix-reference-swatch-display.md](./084-S2-SPEC-fix-reference-swatch-display.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/utils/token-graph.ts`: Core logic for enrichment and resolution.
    - `src/components/docs/TokenTable.tsx`: UI for rendering swatches.
- **Current State:**
    - `enrichTokensWithLineage` builds a `nameMap` but doesn't propagate types.
    - `resolveTerminalValue` uses `nameMap.get(token.references[0])`.
    - `TokenRow` strictly checks `token.type === "color"`.

## 2. Task List 📋

### Phase 1: Logic Enrichment (`src/utils/token-graph.ts`)
- [ ] **Task 1.1: Fix `nameMap` prioritization.** Ensure `Global > Base` tokens are prioritized in the map to prevent aliases from pointing to other aliases if names collide.
- [ ] **Task 1.2: Implement Type Propagation.** Add a pass in `enrichTokensWithLineage` to resolve the type of `unknown` tokens by following their reference chain.
- [ ] **Task 1.3: Robust terminal resolution.** Update `resolveTerminalValue` to ensure it returns the literal value if the parent is found but has no further references.

### Phase 2: UI Refinement (`src/components/docs/TokenTable.tsx`)
- [ ] **Task 2.1: Implement `isColorValue` utility.** A simple regex check for hex/rgb/oklch.
- [ ] **Task 2.2: Loosen Swatch Guard.** Update `TokenRow` to show swatch if `type === 'color'` OR `isColorValue(token.resolvedValue)`.

### Phase 3: Validation & Cleanup
- [ ] **Task 3.1: Manual Verification.** Verify Alias tokens in the UI.
- [ ] **Task 3.2: Strategic Reflection.** Document tech debt and lessons learned.

## 3. Detailed Execution Steps

### Step 1.1: `token-graph.ts` - Map Priority
- **Location:** `enrichTokensWithLineage`
- **Change:** Ensure the sorting logic for the `nameMap` correctly handles the `sourceFile` priority.

### Step 1.2: `token-graph.ts` - Propagation
- **Location:** `enrichTokensWithLineage`
- **Action:**
```typescript
tokens.forEach(token => {
  if (token.type === 'unknown' || !token.type) {
    token.type = resolveTerminalType(token, nameMap);
  }
});
```

---

**Next:** Generate S4-HANDOFF.
