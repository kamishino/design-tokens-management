# 💡 IDEA: Deep Hierarchical Grouping

**ID:** 016
**Type:** IDEA
**Slug:** deep-hierarchical-grouping
**Status:** APPROVED
**Chosen Option:** Option B (Divided Sections) for Sub-categories

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/utils/token-grouping.ts` (Confirmed mapping error: `'colors'` vs `'color'`).
    - `src/components/explorer/CategoryAccordion.tsx` (Current 1-level UI).
    - `src/components/docs/TokenTable.tsx` (Reusable table component).

- **✅ Tech Stack Confirmation:**
    - **Logic:** Array nesting and grouping.
    - **UI:** Visual Dividers + Tables.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Sub-category is always the second part of the token path (e.g., `color.neutral.50` -> `neutral`).
    - **Risk:** Some tokens might only have 2 levels (e.g., `spacing.base`).
    - **Mitigation:** If no sub-category exists, group them under a default "Base" or "General" section.

---

## 1. The Vision 👁️

Evolve the **Global Primitives** navigation into a 3-dimensional system. We will replace the flat category view with a **Main Category > Sub-category > Token** hierarchy. This mimics the organization of high-end design systems, allowing users to collapse massive groups (like Colors) while using visual dividers to navigate specific palettes (Neutral, Blue, Red) within a single view.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User found the current grouping inaccurate (mapping error) and too shallow for large token sets. Preference shifted from nested accordions to visual dividers for the second level to prioritize "scannability" over "click-to-reveal".
- **Why this approach?** Level 1 Accordions provide high-level organization, while Level 2 Headers + Level 3 Tables provide the fastest way to read technical specs without excessive UI interaction.

## 3. Core Problem 🚩

- **Mapping Mismatch:** Primitive colors are being categorized incorrectly because of a pluralization bug.
- **Visual Clutter:** A single table for all colors is too long and hard to navigate visually.
- **Structural Inaccuracy:** The current 1-level grouping doesn't reflect the logical intent of the multi-file token structure.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Correct Mapping** | **Must Have** | Fix `'colors'` -> `'color'` in `token-grouping.ts`. |
| **3-Level Data Model** | **Must Have** | Update `TokenCategory` to include an array of `SubCategory`. |
| **Visual Section Headers**| **Must Have** | Prominent headers within the accordion for Level 2 groups. |
| **Base/Fallback Grouping**| **Must Have** | Handle tokens with missing sub-categories (e.g., `spacing.base`). |
| **Search Integration** | **Must Have** | Ensure filtering preserves the 3-level structure. |

## 5. Technical Approach 🏗️

1.  **Logic Update (`token-grouping.ts`):**
    - Refactor `groupTokensByCategory` to return a nested object: `Category -> SubCategory -> Tokens[]`.
    - Implement logic to extract Level 2 from the `path` array.
2.  **UI Update (`CategoryAccordion.tsx`):**
    - Map through sub-categories inside each accordion item.
    - Render a `SectionHeader` followed by the `TokenTable`.
3.  **Refinement:**
    - Fix the pluralization bug in the mapping constant.
    - Ensure the Search filter correctly prunes empty sub-categories.

## 6. Success Criteria ✅

- [ ] "Colors" category correctly contains all swatches from `color.neutral`, `color.blue`, etc.
- [ ] Inside "Colors", "Neutral" and "Blue" are separated by clear visual headers.
- [ ] Searching "500" only shows sub-categories that contain matching tokens.
- [ ] Tokens like `spacing.base` appear in a "General" or "Base" section within the Layout accordion.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/016-S1-IDEA-deep-hierarchical-grouping.md` to create detailed specification.
