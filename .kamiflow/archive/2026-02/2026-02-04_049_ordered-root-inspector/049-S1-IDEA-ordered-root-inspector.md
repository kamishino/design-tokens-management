# 💡 IDEA: Ordered Root Inspector

**ID:** 049
**Type:** IDEA
**Slug:** ordered-root-inspector
**Status:** APPROVED
**Chosen Option:** Option B (The Visual Root Inspector)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/utils/token-grouping.ts`: Current grouping logic uses `.sort()` which breaks JSON order.
- `src/utils/token-graph.ts`: `getUpstreamLineage` exists, making root value resolution feasible.
- `src/components/docs/TokenTable.tsx`: Main UI where the inspector will be integrated.

✅ **Functions Verified:**
- `enrichTokensWithLineage`: Provides the dependency graph needed for deep resolution.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Transform the Token Viewer into a high-fidelity "Inspector" that respects the designer's intent by preserving JSON declaration order. We will implement a "Root Value Tooltip" that allows users to instantly see the final resolved value (e.g., HEX color or Number) behind any alias, complete with visual swatches and technical data, eliminating the need for manual cross-referencing.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Alphabetical sorting and sub-category grouping currently obscure the logical flow of design tokens. Users often get lost when trying to find the actual value of an alias like `text.primary`.
- **Why this option?** Option B provides a professional balance of visual polish and technical utility. By resolving the "endpoint" of a reference chain and displaying it in a rich tooltip, we provide immediate clarity while keeping the main table clean and organized according to the source file.

## 3. Core Problem 🚩

- **Ordering Chaos:** Current UI sorts tokens alphabetically, making it hard to follow structured systems (e.g., scale 100 to 900).
- **Reference Blindness:** Users see `{color.blue.600}` but don't know the actual color without jumping to another file.
- **Navigational Fatigue:** Constant switching between Alias and Base files to verify values.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **JSON Declaration Order** | Must Have | Remove grouping/sorting to mirror physical file order |
| **Root Value Resolver** | Must Have | Compute the final non-reference value for every token |
| **Rich Visual Tooltip** | Must Have | Show color swatch + root value on hover with 300ms delay |
| **Space Mono Formatting** | Must Have | Use technical font for root values in tooltip |
| **Flat Table Toggle** | Should Have | Option to see tokens without sub-category headers |

## 5. Technical Approach 🏗️

- **Refined Grouping:** Update `groupTokensByFile` to skip `subCategories` and `.sort()` steps, returning a simple ordered list of `TokenDoc`.
- **Recursive Resolution:** Enhance `token-graph.ts` with a `getResolvedValue(token, tokenMap)` function that finds the terminal value in a reference chain.
- **Tooltip Implementation:** Use Chakra UI `Tooltip` or `Popover` with `openDelay` and custom `bg` matching the IDE theme.
- **Data Modeling:** Add `resolvedValue` property to `TokenDoc` interface.

## 6. Success Criteria ✅

- [ ] Tokens in `global/base/colors.json` appear in the order: 50, 100, 200... (not alphabetically).
- [ ] Hovering over `{color.blue.600}` shows a tooltip with a blue square and the text `#3182CE`.
- [ ] The tooltip appears with a comfortable 300ms-500ms delay.
- [ ] The main table no longer shows redundant sub-category headers if requested.

## 7. Estimated Timeline ⏳

- 1-2 Days.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/049-S1-IDEA-ordered-root-inspector.md` to define the resolution algorithm.
