# 📋 SPEC: Ghost Token Fallback Resolution

**ID:** 087
**Type:** SPEC
**Slug:** ghost-token-fallback-resolution
**Status:** DRAFT
**Parent IDEA:** [087-S1-IDEA-ghost-token-fallback-resolution.md](./087-S1-IDEA-ghost-token-fallback-resolution.md)

---

## 1. Objective 🎯
Update the Token Graph resolution logic to ignore "Ghost Tokens" (tokens with empty/null values) during the shadowing lookup, ensuring the system falls back to the next valid definition.

## 2. User Stories 👤
- **As a Developer**, I can scaffold client override files with empty values without breaking the global token display.
- **As a System**, I should only resolve to tokens that actually have data.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Resolution Predicate
```typescript
function isValidCandidate(token: TokenDoc): boolean {
  return (
    token.value !== undefined && 
    token.value !== null && 
    token.value !== "" &&
    token.value !== "{}" // edge case for empty objects
  );
}
```

## 4. Acceptance Criteria ✅
- [ ] `resolveTerminalValue` iterates through `nameMap` candidates.
- [ ] Skips candidate if `value` is falsy or empty string.
- [ ] Returns the first valid candidate's resolved value.
- [ ] Matches `resolveTerminalType` logic for consistency.

## 5. Implementation Strategy 🏗️
- **Update `resolveTerminalValue`**:
  - Replace `candidates.find` with a loop or filtered find.
  - Check `!c.value` condition.
- **Update `resolveTerminalType`**:
  - Prioritize candidates with known types.

## 6. Edge Cases 🚩
- **All Ghosts**: If all definitions are empty, return the original token's value (empty) as a last resort.
- **Explicit Empty**: If a user *wants* to override with empty (e.g., to hide something), this logic prevents it. (Acceptable trade-off for now; explicit `null` support deferred).

---

**Next:** Generate S3-BUILD.
