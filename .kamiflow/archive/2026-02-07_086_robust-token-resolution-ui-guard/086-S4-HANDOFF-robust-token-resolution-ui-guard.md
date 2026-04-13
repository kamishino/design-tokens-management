# 🌉 HANDOFF: Robust Token Resolution and UI Guard

**ID:** 086
**Type:** HANDOFF
**Slug:** robust-token-resolution-ui-guard
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Fix the "Invisible Swatch" bug by forcing `resolveTerminalValue` to recurse until a primitive is found, and preventing the UI from rendering invalid CSS values.

## 2. Context Package 📦
- **S1-IDEA:** [086-S1-IDEA-robust-token-resolution-ui-guard.md](./086-S1-IDEA-robust-token-resolution-ui-guard.md)
- **S2-SPEC:** [086-S2-SPEC-robust-token-resolution-ui-guard.md](./086-S2-SPEC-robust-token-resolution-ui-guard.md)
- **S3-BUILD:** [086-S3-BUILD-robust-token-resolution-ui-guard.md](./086-S3-BUILD-robust-token-resolution-ui-guard.md)

## 3. Constraints 🔒
- **Recursion Depth:** Keep the limit at 10 to prevent stack overflows.
- **Performance:** Regex checks are fast enough for the table.

## 4. The Battle Plan 🔨

### Logic Fix (`src/utils/token-graph.ts`)
1.  **Update `resolveTerminalValue`**:
    - Ensure it uses the first reference name correctly.
    - If recursion returns a value that *is still a reference*, try to resolve *that* (though the graph structure usually handles this via the parent chain).
    - **CRITICAL:** Ensure `resolveTerminalValue` returns the `parent.resolvedValue` if available, otherwise recurse.

### UI Fix (`src/components/docs/TokenTable.tsx`)
1.  **Update `isColorValue`**: Add explicit rejection for `{`.
2.  **Update `TokenRow`**: Use the strict check.

## 5. Verification Contract ✅
- [ ] Swatches visible and correct color.
- [ ] No `{ref}` strings in CSS background.

---

**Execution starts now.**
