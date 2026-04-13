# 🌉 HANDOFF: Ghost Token Fallback Resolution

**ID:** 087
**Type:** HANDOFF
**Slug:** ghost-token-fallback-resolution
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Fix the "Ghost Token" bug where empty overrides break resolution.

## 2. Context Package 📦
- **S1-IDEA:** [087-S1-IDEA-ghost-token-fallback-resolution.md](./087-S1-IDEA-ghost-token-fallback-resolution.md)
- **S2-SPEC:** [087-S2-SPEC-ghost-token-fallback-resolution.md](./087-S2-SPEC-ghost-token-fallback-resolution.md)
- **S3-BUILD:** [087-S3-BUILD-ghost-token-fallback-resolution.md](./087-S3-BUILD-ghost-token-fallback-resolution.md)

## 3. Constraints 🔒
- **Performance:** Keep iteration efficient (early exit).
- **Type Safety:** Handle `any` value checks safely.

## 4. The Battle Plan 🔨

### Logic Fix (`src/utils/token-graph.ts`)
1.  **Update `resolveTerminalValue`**:
    - Modify the `parent` lookup to ignore candidates with falsy/empty values.
    - `c.id !== token.id && isValidValue(c.value)`
2.  **Update `resolveTerminalType`**:
    - Modify lookup to ignore candidates with `type === 'unknown'`.

## 5. Verification Contract ✅
- [ ] Ghost tokens ignored.
- [ ] Valid shadows resolved.

---

**Execution starts now.**
