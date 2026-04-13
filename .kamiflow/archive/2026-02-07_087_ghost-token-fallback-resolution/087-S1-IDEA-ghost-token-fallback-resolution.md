# 💡 IDEA: Ghost Token Fallback Resolution

**ID:** 087
**Type:** IDEA
**Slug:** ghost-token-fallback-resolution
**Status:** APPROVED
**Chosen Option:** Option B (The Smart Resolver)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/utils/token-graph.ts` (Found `resolveTerminalValue` logic)
- `src/utils/token-parser.ts` (Verified parser allows empty strings if keys exist)

✅ Functions Verified: 
- `resolveTerminalValue` currently picks the first candidate that isn't `self`.
- It does NOT check if that candidate has a meaningful value.

⚠️ Assumptions Made: 
- The user's project contains "Ghost Tokens" (tokens with empty values or placeholders) in high-priority Client files.
- These ghosts are masking the valid Alias/Base tokens in the `nameMap`.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Make the Token Graph resilient to incomplete or "scaffolded" token files. If a high-priority token (e.g., Client override) exists but has no value (empty string/null), the resolution logic should intelligently "fall back" to the next available definition in the shadowing chain (e.g., Global Alias).

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user has Client override files that are likely generated or scaffolded, containing tokens with empty values. The current shadowing logic sees these as valid "overrides" and stops looking, resulting in unresolved values.
- **Why this option?** Option B ensures that `resolveTerminalValue` is semantic—it looks for the *value*, not just the *definition*. It treats empty overrides as "transparent".

## 3. Core Problem 🚩

- `nameMap` candidates list contains tokens with empty values (Ghosts).
- `resolveTerminalValue` picks the Ghost because it has high priority.
- Resolution terminates with an empty value or broken reference.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Value Validity Check** | Must Have | Check `candidate.value` is not empty/null before selecting. |
| **Fallback Iteration** | Must Have | Iterate through *all* candidates until a valid one is found. |
| **Ghost Skipping** | Must Have | Explicitly log or skip tokens that are effectively empty. |

## 5. Technical Approach 🏗️

- **Refactor `resolveTerminalValue`:**
    - Instead of `candidates.find(...)`, use a loop or `find` with a stricter predicate.
    - Predicate: `id !== token.id` AND `value` is truthy (not `""`, `null`, `undefined`).
- **Refactor `resolveTerminalType`:**
    - Apply similar logic: skip candidates with `type === 'unknown'` if possible, or prioritize typed candidates.

## 6. Success Criteria ✅

- [ ] `resolveTerminalValue` skips empty Client tokens and finds the Global Alias value.
- [ ] Swatches display correctly even if an empty override file exists.
- [ ] No regression in resolution speed.

## 7. Estimated Timeline ⏳

- 30 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/087-S1-IDEA-ghost-token-fallback-resolution.md` to create detailed specification.
