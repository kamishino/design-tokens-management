# 🌉 HANDOFF: Fix Reference Swatch Display

**ID:** 084
**Type:** HANDOFF
**Slug:** fix-reference-swatch-display
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Fix the missing Swatch display for Alias tokens by propagating the `color` type through the dependency graph and ensuring terminal value resolution.

## 2. Context Package 📦
- **S1-IDEA:** [084-S1-IDEA-fix-reference-swatch-display.md](./084-S1-IDEA-fix-reference-swatch-display.md)
- **S2-SPEC:** [084-S2-SPEC-fix-reference-swatch-display.md](./084-S2-SPEC-fix-reference-swatch-display.md)
- **S3-BUILD:** [084-S3-BUILD-fix-reference-swatch-display.md](./084-S3-BUILD-fix-reference-swatch-display.md)

## 3. Constraints 🔒
- **Max File Size:** Keep components under 300 lines.
- **Type Safety:** Maintain Zod/TypeScript compliance.
- **Performance:** Avoid unnecessary double-loops; optimize the enrichment pass.

## 4. The Battle Plan 🔨

### Logic Fix (`src/utils/token-graph.ts`)
1.  **Refactor `enrichTokensWithLineage`**: 
    - Improve `nameMap` sorting.
    - Add `resolveTerminalType` helper.
    - Perform a type propagation pass.
2.  **Harden `resolveTerminalValue`**: Ensure it doesn't return `{ref}` strings.

### UI Fix (`src/components/docs/TokenTable.tsx`)
1.  **Update `TokenRow`**: Loosen the `type === "color"` check to include value-based detection.

## 5. Verification Contract ✅
- [ ] Swatches visible for `Global > Alias` tokens.
- [ ] `resolvedValue` column shows hex code, not reference string.
- [ ] Lint pass.

---

**Execution starts now.**
