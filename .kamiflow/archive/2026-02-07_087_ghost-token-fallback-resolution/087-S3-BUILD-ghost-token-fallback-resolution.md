# 🔨 BUILD: Ghost Token Fallback Resolution

**ID:** 087
**Type:** BUILD
**Slug:** ghost-token-fallback-resolution
**Status:** DRAFT
**Parent SPEC:** [087-S2-SPEC-ghost-token-fallback-resolution.md](./087-S2-SPEC-ghost-token-fallback-resolution.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/utils/token-graph.ts`
- **Current State:**
    - `resolveTerminalValue` uses `candidates.find(c => c.id !== token.id)`.
    - No validation of `c.value`.

## 2. Task List 📋

### Phase 1: Logic Refactor (`src/utils/token-graph.ts`)
- [ ] **Task 1.1: Implement `isValidCandidate` helper.** (Inline or separate).
- [ ] **Task 1.2: Update `resolveTerminalValue`.** Iterate candidates until a valid one is found.
- [ ] **Task 1.3: Update `resolveTerminalType`.** Iterate candidates until a typed one is found.

### Phase 2: Verification
- [ ] **Task 2.1: Verify resolution.** Ensure `action.primary-bg` resolves to hex.

## 3. Detailed Execution Steps

### Step 1.2: `resolveTerminalValue`
```typescript
const parent = candidates.find(c => 
  c.id !== token.id && 
  c.value !== undefined && 
  c.value !== "" && 
  c.value !== null
);
```

---

**Next:** Generate S4-HANDOFF.
