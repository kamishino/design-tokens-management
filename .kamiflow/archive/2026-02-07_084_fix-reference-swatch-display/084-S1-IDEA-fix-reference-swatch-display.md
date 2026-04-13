# 💡 IDEA: Fix Reference Swatch Display

**ID:** 084
**Type:** IDEA
**Slug:** fix-reference-swatch-display
**Status:** APPROVED
**Chosen Option:** Option B (The Lineage Inheritor)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/docs/TokenTable.tsx`
- `src/utils/token-parser.ts`
- `src/utils/token-graph.ts`

✅ Functions Verified: 
- `TokenRow` renders swatch if `token.type === "color"` at line ~55.
- Swatch uses `bg={token.resolvedValue || token.value}`.
- `enrichTokensWithLineage` populates `resolvedValue` using `resolveTerminalValue`.

⚠️ Assumptions Made: 
- Problematic tokens are missing 'type: color' on reference tokens in Alias files.
- Name-based resolution fails if references don't match exactly or maps are incomplete.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Ensure that all color tokens, whether defined as hex values or as references to other tokens (Alias tokens), display their visual color swatch in the TokenTable. By inheriting metadata like `type` from the terminal reference, we maintain a robust visual documentation without requiring redundant manual tagging in JSON files.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current system fails to show swatches for Alias tokens because they lack the `type: "color"` property in the source JSON. Furthermore, the `resolvedValue` is failing to resolve terminal hex codes for certain reference chains, likely due to prioritized mapping issues or depth limits.
- **Why this option?** Option B is chosen because it addresses the root cause at the architectural level (the Token Graph). Instead of just relaxing UI checks (Option A) or guessing types (Option C), it ensures that the data structure itself becomes "intelligent" by propagating properties from parent tokens to their aliases.

## 3. Core Problem 🚩

- Alias tokens (references) appear as "unknown" type, causing the UI to skip the Swatch box.
- Reference resolution is failing for some chains, resulting in `{token.path}` being displayed as the value instead of the actual color.
- Loss of visual context in the `TokenTable` makes it difficult for designers to verify semantic mappings.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Type Propagation** | Must Have | If a token type is `unknown` but it references a `color`, update its type to `color`. |
| **Deep Value Resolution** | Must Have | Fix `resolveTerminalValue` to ensure terminal hex/values are reached. |
| **Priority Mapping Fix** | Must Have | Ensure `Global > Base` tokens are correctly indexed in the `nameMap` even when shadowed. |
| **Swatch Fallback** | Should Have | Use `resolvedValue` as a secondary hint for the UI to show the Swatch. |
| **Circular Guard** | Won't Have | Advanced circular dependency detection (deferred). |

## 5. Technical Approach 🏗️

- **Enhance `enrichTokensWithLineage`:**
    - Update the `nameMap` construction to ensure all tokens are searchable by their short name (e.g., `color.blue.600`).
    - After building the graph, iterate through tokens and if `type` is `unknown`, traverse the reference chain to find a parent with a valid `type`.
    - Apply the parent's `type` to the child.
- **Refactor `resolveTerminalValue`:**
    - Increase robustness of the recursive lookup.
    - Ensure it returns the original value if no reference is found, but returns the hex/string if it eventually reaches a "Base" token.
- **UI Update (`TokenTable.tsx`):**
    - Slightly loosen the check to: `(token.type === "color" || isColorValue(token.resolvedValue))`.

## 6. Success Criteria ✅

- [ ] Alias tokens (e.g., `semantic.primary`) show the color swatch of their referenced base token.
- [ ] The "Value & Ref" column correctly displays the terminal value for Alias tokens.
- [ ] No regression in performance when loading >500 tokens.

## 7. Estimated Timeline ⏳

- 1 day (Rapid implementation & validation).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/084-S1-IDEA-fix-reference-swatch-display.md` to create detailed specification.
