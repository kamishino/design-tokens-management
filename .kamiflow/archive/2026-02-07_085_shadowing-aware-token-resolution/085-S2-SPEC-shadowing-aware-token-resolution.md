# 📋 SPEC: Shadowing-Aware Token Resolution

**ID:** 085
**Type:** SPEC
**Slug:** shadowing-aware-token-resolution
**Status:** DRAFT
**Parent IDEA:** [085-S1-IDEA-shadowing-aware-token-resolution.md](./085-S1-IDEA-shadowing-aware-token-resolution.md)

---

## 1. Objective 🎯
Upgrade the Token Graph to support multi-layered token definitions (shadowing), allowing references to resolve to terminal values even when multiple tokens share the same name across different files.

## 2. User Stories 👤
- **As a System Architect**, I want to define a "base" blue and an "alias" blue with the same name, so that I can override values without breaking the reference chain.
- **As a User**, I want my swatches to show the final color even if the token structure is complex.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Updated `nameMap`
- **Current:** `Map<string, TokenDoc>` (Collision prone)
- **New:** `Map<string, TokenDoc[]>` (Collision resistant)

### 3.2 Shadowing Resolution Logic
```typescript
function getParent(refName: string, currentToken: TokenDoc, nameMap: Map<string, TokenDoc[]>): TokenDoc | undefined {
  const candidates = nameMap.get(refName) || [];
  // Return the first candidate that isn't the current token itself
  return candidates.find(c => c.id !== currentToken.id);
}
```

## 4. Acceptance Criteria ✅
- [ ] `enrichTokensWithLineage` stores all definitions for a name in the `nameMap`.
- [ ] `resolveTerminalValue` correctly skips the current token when searching the `nameMap`.
- [ ] Swatches are visible for shadowed tokens.
- [ ] No performance degradation for large token sets.

## 5. Implementation Strategy 🏗️
- **Refactor `enrichTokensWithLineage`**: Change `nameMap` to store arrays and implement priority sorting within those arrays.
- **Update Helpers**: Update `resolveTerminalType`, `resolveTerminalValue`, and `getUpstreamLineage` to handle the `TokenDoc[]` structure.
- **Priority Logic**: Use the existing priority scoring (Client: 3, Alias: 2, Base: 1) to sort candidates in the `nameMap`.

## 6. Edge Cases 🚩
- **Self-referencing but NOT shadowing**: If a token references itself but there are no other candidates in the map, resolution should return the raw value.
- **Deep Shadowing**: A -> A (shadow) -> A (shadow). The logic must be recursive.

---

**Next:** Generate S3-BUILD.
