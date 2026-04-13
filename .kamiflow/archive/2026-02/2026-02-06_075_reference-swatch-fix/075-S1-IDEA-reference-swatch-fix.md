# 💡 IDEA: Reference Swatch Restoration

**ID:** 075
**Type:** IDEA
**Slug:** reference-swatch-fix
**Status:** APPROVED
**Chosen Option:** Option B (The Hierarchical Linker)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/utils/token-graph.ts`: Contains the `enrichTokensWithLineage` logic.
- `src/utils/token-parser.ts`: Confirmed `references` array contains raw token names.

✅ **Functions Verified:**
- `enrichTokensWithLineage`: Currently builds a map keyed by `token.id` (Composite).
- `resolveTerminalValue`: Fails to find parent docs because it searches for names in the ID-keyed map.

⚠️ **Assumptions Made:**
- We need a secondary `nameToDocMap` to facilitate name-based reference resolution.
- Priority for the name-based map: Global Base < Global Alias < Client Overrides.

🚫 **Hallucination Risks:** None. Symptom matches the architectural change from Task 063 (Canonical Identity).

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Restore visual confidence to the Design Token Manager by ensuring all Color swatches render correctly, even when they point to other tokens. By upgrading our graph resolver to be "Name-Aware" and "Hierarchy-Sensitive," we bridge the gap between unique file paths and the intuitive dot-notation names used in Figma and Style Dictionary.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that swatches disappear in the Alias Token view. This is because our recent "Composite ID" fix broke the link between `{name}` references and the physical tokens.
- **Why this option?** Option B provides a robust, pre-calculated solution. By building a prioritized name map (Base < Alias), we ensure that an Alias token can always "find" its base foundation value, ensuring the swatch shows the final resolved hex code.

## 3. Core Problem 🚩

- **Reference Disconnect:** `{color.blue.500}` cannot be found in a map keyed by `/tokens/global/base/colors.json:color.blue.500`.
- **Empty Swatches:** Since the resolver fails, `resolvedValue` remains undefined, and references aren't valid CSS colors.
- **Visual Blindness:** Users can't verify if their aliases are pointing to the correct semantic intent.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Name-Based Map** | Must Have | Build a lookup map keyed by token name. |
| **Priority Loading** | Must Have | Global Base < Global Alias hierarchy. |
| **Recursive Resolver Fix** | Must Have | Point `resolveTerminalValue` to the name map. |
| **Visual Validation** | Must Have | Swatches must appear in Global > Alias views. |

## 5. Technical Approach 🏗️

1. **Refactor Graph Util:** Update `enrichTokensWithLineage` in `token-graph.ts`.
2. **Double Mapping:** 
   - Keep the ID map for lineage/dependents (exact pathing).
   - Create a `nameMap` for value resolution (flexible naming).
3. **Hierarchy Injection:**
   - Iterate tokens in order: Global Base -> Global Alias -> Clients.
   - Higher priority tokens overwrite the same name in the `nameMap`.
4. **Resolution Update:** Update `resolveTerminalValue` to use the `nameMap`.

## 6. Success Criteria ✅

- [ ] Swatches in `global/alias/colors.json` show the resolved hex code from `global/base`.
- [ ] Deeply nested references (Alias -> Alias -> Base) resolve successfully.
- [ ] No regression in the "Jump to definition" logic (which relies on IDs).

## 7. Estimated Timeline ⏳

0.5 Days (Logic correction + testing).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/075-S1-IDEA-reference-swatch-fix.md` to create detailed specification.
