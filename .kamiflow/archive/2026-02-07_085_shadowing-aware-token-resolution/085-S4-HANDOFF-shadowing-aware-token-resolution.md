# 🌉 HANDOFF: Shadowing-Aware Token Resolution

**ID:** 085
**Type:** HANDOFF
**Slug:** shadowing-aware-token-resolution
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Fix the token resolution failure caused by "Shadowing" (name collisions across files) by upgrading the `nameMap` to support multiple definitions and implementing a shadowing-aware lookup strategy.

## 2. Context Package 📦
- **S1-IDEA:** [085-S1-IDEA-shadowing-aware-token-resolution.md](./085-S1-IDEA-shadowing-aware-token-resolution.md)
- **S2-SPEC:** [085-S2-SPEC-shadowing-aware-token-resolution.md](./085-S2-SPEC-shadowing-aware-token-resolution.md)
- **S3-BUILD:** [085-S3-BUILD-shadowing-aware-token-resolution.md](./085-S3-BUILD-shadowing-aware-token-resolution.md)

## 3. Constraints 🔒
- **Consistency:** Ensure `resolveTerminalValue`, `resolveTerminalType`, and `getUpstreamLineage` all use the new lookup logic.
- **Performance:** Multi-value Map lookup is O(1), but sorting happens during initialization. Ensure this is done once.

## 4. The Battle Plan 🔨

### Logic Upgrade (`src/utils/token-graph.ts`)
1.  **Refactor `nameMap`**: Change to `Map<string, TokenDoc[]>` and sort by priority.
2.  **Update Resolution Helpers**:
    - Update `resolveTerminalType` to handle `TokenDoc[]`.
    - Update `resolveTerminalValue` to handle `TokenDoc[]`.
    - Update `getUpstreamLineage` to handle `TokenDoc[]`.
    - **Crucial:** Always skip the current token in the candidate list to allow "looking through" to the shadowed definition.

## 5. Verification Contract ✅
- [ ] All swatches for reference tokens (shadowed or not) display correctly.
- [ ] "Value & Ref" column shows terminal hex value.
- [ ] No "Circular Reference" false positives.

---

**Execution starts now.**
