# 💡 IDEA: Robust Token Resolution and UI Guard

**ID:** 086
**Type:** IDEA
**Slug:** robust-token-resolution-ui-guard
**Status:** APPROVED
**Chosen Option:** Option B (The Deep Resolver)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/utils/token-graph.ts` (Found `resolveTerminalValue` logic)
- `src/components/docs/TokenTable.tsx` (Found `TokenRow` logic)

✅ Functions Verified: 
- `resolveTerminalValue` currently fails to return the terminal hex value when shadowing is involved.
- `TokenRow` currently passes unresolved reference strings to the CSS `background` property.

⚠️ Assumptions Made: 
- The `nameMap` logic from Task 085 is correct, but the recursion might be terminating early or returning the wrong value.
- Chakra UI is trying to resolve the string as a theme token when it shouldn't.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Ensure that `resolveTerminalValue` always drills down to the final hex/primitive value, even through multiple layers of shadowing. Simultaneously, protect the UI from receiving raw `{reference}` strings as background colors, preventing CSS errors.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The previous fix (Task 085) correctly linked the lineage (Upstream works), but the `resolvedValue` function is still returning the raw reference string. This suggests the recursion logic is flawed or the map lookup is returning the alias itself instead of the base.
- **Why this option?** Option B fixes the root cause (resolution logic) while adding a necessary safety layer to the UI (Option A's benefit).

## 3. Core Problem 🚩

- `resolveTerminalValue` returns `{ref}` strings instead of hex codes.
- `TokenTable` passes these strings to `bg`, causing invalid CSS.
- Swatches appear but are broken/invisible due to invalid background values.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Deep Value Resolution** | Must Have | Recursively follow references until a non-reference value is found. |
| **UI Color Guard** | Must Have | Only render Swatch `Box` if the value is a valid CSS color string. |
| **Reference Stripping** | Should Have | If a value is `{...}`, strip the braces before displaying in the "Value" column if it resolved. |

## 5. Technical Approach 🏗️

- **Refactor `resolveTerminalValue` in `token-graph.ts`:**
    - If a parent is found, recurse on the parent.
    - If the result of recursion is *still* a reference string (starts with `{`), try to resolve *that* string again (handling chained refs).
    - Add a check: if `result === token.value` (no progress), return it to prevent loops.
- **Update `TokenTable.tsx`:**
    - Enhance `isColorValue` regex to stricter checks.
    - Wrap the `Box` render in a strict `if (isColorValue(displayColor))` block.

## 6. Success Criteria ✅

- [ ] `resolveTerminalValue` returns `#2B4D86` for `action.primary-bg`.
- [ ] Swatch displays the correct blue color.
- [ ] No invalid CSS in DevTools.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/086-S1-IDEA-robust-token-resolution-ui-guard.md` to create detailed specification.
