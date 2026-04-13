# 🔨 BUILD: Robust Token Resolution and UI Guard

**ID:** 086
**Type:** BUILD
**Slug:** robust-token-resolution-ui-guard
**Status:** DRAFT
**Parent SPEC:** [086-S2-SPEC-robust-token-resolution-ui-guard.md](./086-S2-SPEC-robust-token-resolution-ui-guard.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/utils/token-graph.ts`
    - `src/components/docs/TokenTable.tsx`
- **Current State:**
    - `resolveTerminalValue` is implemented but possibly returning early.
    - `TokenRow` has a loose `shouldShowSwatch` check.

## 2. Task List 📋

### Phase 1: Logic Hardening (`src/utils/token-graph.ts`)
- [ ] **Task 1.1: Deep Recursion Fix.** Update `resolveTerminalValue` to ensure it returns the *resolved* value of the parent, not the parent object itself or an intermediate ref.
- [ ] **Task 1.2: Reference Extraction.** Ensure `resolveTerminalValue` parses the `{ref}` string correctly to find the key for the map lookup.

### Phase 2: UI Safety (`src/components/docs/TokenTable.tsx`)
- [ ] **Task 2.1: Strict Color Regex.** Update `isColorValue` to reject strings starting with `{`.
- [ ] **Task 2.2: Conditional Rendering.** Only render the `Box` if `isColorValue` returns true.

## 3. Detailed Execution Steps

### Step 1.1: `resolveTerminalValue`
- The current implementation takes `token.references[0]` as the key.
- We need to ensure that if `token.value` is `{foo}`, we look up `foo`.
- Verify `extractReferences` usage.

### Step 2.1: `TokenTable.tsx`
```typescript
const isColorValue = (val: any): boolean => {
  if (typeof val !== 'string') return false;
  // Explicitly reject references
  if (val.trim().startsWith('{')) return false;
  return /^(#|rgba?\(|hsla?\(|oklch\(|var\()|[a-z]{3,}$/i.test(val);
};
```

---

**Next:** Generate S4-HANDOFF.
