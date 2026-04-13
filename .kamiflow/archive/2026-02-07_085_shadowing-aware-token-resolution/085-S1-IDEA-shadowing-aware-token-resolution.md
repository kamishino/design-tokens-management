# 💡 IDEA: Shadowing-Aware Token Resolution

**ID:** 085
**Type:** IDEA
**Slug:** shadowing-aware-token-resolution
**Status:** APPROVED
**Chosen Option:** Option B (Enhanced Priority Map)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/utils/token-graph.ts` (Found `enrichTokensWithLineage` and `resolveTerminalValue`)
- `src/components/docs/TokenTable.tsx` (Confirmed Swatch rendering logic)

✅ Functions Verified: 
- `resolveTerminalValue` currently hits a depth limit and returns `token.value` if a parent cannot be found or resolves to itself.
- `nameMap` construction in `enrichTokensWithLineage` uses `forEach` on a sorted list, causing later (higher priority) tokens to overwrite earlier ones.

⚠️ Assumptions Made: 
- The user has tokens that shadow each other (e.g., `alias/color.blue.600` referencing `{color.blue.600}`).
- The `nameMap` collision is the root cause of the resolution failure.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Enable robust token resolution that supports "Shadowing". When a token references another token with the same name (common in multi-file Token Studio setups), the system should intelligently "look through" the current definition to find the underlying value in a lower-priority file (e.g., Global Base).

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** We discovered that `resolveTerminalType` succeeded while `resolveTerminalValue` returned the reference string. This indicates that while the graph found a "parent", that parent was actually the token itself (due to a name collision in the `nameMap`).
- **Why this option?** By upgrading the `nameMap` to store a list of all definitions for a given name (sorted by priority), we can implement "Shadowing-Aware" resolution. This allows a token to reference the "next best" version of itself, mirroring the behavior of professional token tools like Style Dictionary.

## 3. Core Problem 🚩

- `nameMap` overwrites tokens with the same name, losing access to "Base" primitives when they are shadowed by "Aliases".
- Self-referencing chains (due to shadowing) hit recursion limits and fail to resolve to terminal colors.
- Swatches fail to display because they receive the raw `{ref}` string instead of a hex/oklch value.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Multi-Value NameMap** | Must Have | Store `Map<string, TokenDoc[]>` instead of single values. |
| **Shadowing Resolution** | Must Have | Pick the highest priority token for a name that isn't the current token. |
| **Recursive Hardening** | Must Have | Update `resolveTerminalValue` and `resolveTerminalType` to use the new map. |
| **Lineage Visibility** | Should Have | Ensure the Upstream popover shows the correct parent in a shadowed chain. |

## 5. Technical Approach 🏗️

- **Refactor `enrichTokensWithLineage`:**
    - Initialize `nameMap` as `Map<string, TokenDoc[]>`.
    - For each token, push to the list in `nameMap`.
    - Sort each list in the map by priority (Client > Alias > Base).
- **Update Resolution Helpers:**
    - In `resolveTerminalValue(token, nameMap)`, when looking up `refName`:
        - Get the list from `nameMap`.
        - Find the first entry `t` where `t.id !== token.id`.
        - Recurse on that entry.

## 6. Success Criteria ✅

- [ ] Shadowed tokens (e.g., `color.blue.600` in Alias referencing `color.blue.600` in Base) display the correct color swatch.
- [ ] Lineage Popover shows the physical chain across files.
- [ ] No regression in performance.

## 7. Estimated Timeline ⏳

- 2 hours (Logic refactor + verification).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/085-S1-IDEA-shadowing-aware-token-resolution.md` to create detailed specification.
