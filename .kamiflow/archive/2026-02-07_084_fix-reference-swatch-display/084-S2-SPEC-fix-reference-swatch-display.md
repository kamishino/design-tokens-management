# 📋 SPEC: Fix Reference Swatch Display

**ID:** 084
**Type:** SPEC
**Slug:** fix-reference-swatch-display
**Status:** DRAFT
**Parent IDEA:** [084-S1-IDEA-fix-reference-swatch-display.md](./084-S1-IDEA-fix-reference-swatch-display.md)

---

## 1. Objective 🎯
Fix the "Invisible Swatch" bug by ensuring Alias tokens inherit the `color` type from their terminal references and resolving deep reference chains to their final values.

## 2. User Stories 👤
- **As a Designer**, I want to see the color swatch for every color token, even if it's an alias, so I can visually verify mappings.
- **As a Developer**, I want the TokenTable to correctly resolve and display the hex code for reference tokens so I don't have to manually follow chains.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 `TokenDoc` Enrichment
No changes to the interface are required, but the *population* logic for these fields will be enhanced:
- `type`: Will be propagated from parent if current is `unknown`.
- `resolvedValue`: Will be guaranteed to be a terminal value (hex, string, number) and not a `{ref}`.

### 3.2 Resolution Logic (Pseudo-code)
```typescript
function resolveType(token, nameMap): string {
  if (token.type !== 'unknown') return token.type;
  if (token.references.length > 0) {
    const parent = nameMap.get(token.references[0]);
    if (parent) return resolveType(parent, nameMap);
  }
  return 'unknown';
}
```

## 4. Acceptance Criteria ✅
- [ ] `TokenRow` displays a swatch for tokens referencing a color.
- [ ] `resolvedValue` in `TokenTable` shows the terminal color value.
- [ ] `nameMap` in `token-graph.ts` correctly handles `Global > Base` tokens.
- [ ] No regression in rendering performance.

## 5. Implementation Strategy 🏗️
- **Refactor `enrichTokensWithLineage`**: Add a second pass after lineage construction to propagate types.
- **Update `resolveTerminalValue`**: Ensure it handles deep recursion and correctly uses the prioritized `nameMap`.
- **UI Patch**: Add a utility `isColorValue(val)` to `TokenTable.tsx` to provide a fallback for swatch rendering.

## 6. Edge Cases 🚩
- **Circular References**: Handled by existing depth limit (10) in `resolveTerminalValue`.
- **Missing Parents**: If a parent is missing, the type remains `unknown` (safe fallback).
- **Shadowed Names**: The `nameMap` must prioritize `Base` tokens if multiple tokens share the same name but different source files.

---

**Next:** Generate S3-BUILD.
