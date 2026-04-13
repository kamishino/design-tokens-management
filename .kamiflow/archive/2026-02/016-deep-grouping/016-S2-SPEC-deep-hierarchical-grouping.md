# 🏭 SPECIFICATION: Deep Hierarchical Grouping

**ID:** 016
**Type:** SPEC
**Slug:** deep-hierarchical-grouping
**Parent:** 016-S1-IDEA-deep-hierarchical-grouping.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Manager with high observability.
- **Core Painkiller:** Navigating large sets of primitive tokens without clear hierarchical organization or accurate categorization.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want **visual headers within each category** so that I can quickly distinguish between different palettes (like Neutral vs. Primary) without clicking.
  - _Acceptance:_ The "Colors" accordion content displays sub-headers for "Neutral", "Blue", "Red", etc., followed by their respective token tables.
- **Story:** As a **Developer**, I want **accurate token categorization** so that I don't see colors mixed with animation or layout tokens.
  - _Acceptance:_ Tokens with the `color` prefix appear only in the "Colors" accordion (pluralization bug fixed).
- **Story:** As a **UI Engineer**, I want the **search function to filter at the sub-category level** so that I can find related tokens across the entire system.
  - _Acceptance:_ Searching "100" shows all sub-categories that contain at least one token with "100" in its name or value.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { TokenDoc } from "../../utils/token-parser";

// 1. Level 2: SubCategory Model
export interface SubCategory {
  id: string; // e.g., "neutral", "blue", "base"
  name: string; // e.g., "Neutral", "Blue", "Base"
  tokens: TokenDoc[];
}

// 2. Level 1: Main Category Model (Updated)
export interface TokenCategory {
  id: string; // e.g., "colors", "typography", "layout", "effects"
  title: string; // e.g., "Colors", "Typography & Scaling"
  subCategories: SubCategory[];
  totalCount: number; // Aggregate count of all tokens in all sub-categories
}

// 3. Category Mapping Definition
export interface MappingInfo {
  id: string;
  title: string;
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `groupTokensByCategory(tokens: TokenDoc[], search: string): TokenCategory[]`
  - *Logic:* 
    1. Filter tokens by search string.
    2. Map to Main Categories.
    3. Within each Main Category, group by the 2nd path segment.
    4. Sort sub-categories alphabetically (except "Base" or "General" which should be first).
- **Component:** `SubCategorySection(props: { subCategory: SubCategory })`
  - *Displays:* A styled `Heading` (size="xs" or "sm") and a `TokenTable`.

## 4. Business Logic & Workflows 🧠

1.  **Correcting the Map:**
    - Update `CATEGORY_MAP` in `token-grouping.ts`: Change key `'colors'` to `'color'` to match the actual token paths.

2.  **Deep Grouping Algorithm:**
    - Initialize the 4 main buckets: `colors`, `typography`, `layout`, `effects`.
    - Iterate over filtered tokens.
    - Extract `mainCat = CATEGORY_MAP[token.path[0]]`.
    - Extract `subCatId = token.path[1] || 'base'`.
    - Find or create the `SubCategory` object within the target `TokenCategory`.
    - Push the token into `subCategory.tokens`.

3.  **Expansion State Logic:**
    - Retain the "Default Open" logic for the "Colors" accordion (`id="colors"`).
    - Ensure "Expand All" works correctly by mapping over the top-level Category IDs.

4.  **UI Layout (Interior of Accordion Item):**
    - Instead of one `TokenTable`, use a `VStack` to list `SubCategorySection` components.
    - Add vertical spacing (e.g., `gap={8}`) between sub-sections.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Category Mapping Fix:** Input `color.white` -> Should map to `id: "colors"`.
- **TC-2: Sub-category Extraction:** Input `color.neutral.50` -> Sub-category should be `"neutral"`.
- **TC-3: Fallback Sub-category:** Input `spacing.base` -> Sub-category should be `"base"` (or "General").
- **TC-4: Search Pruning:** Search "neutral" -> "Blue" sub-category should NOT appear in the final output because its `tokens[]` array would be empty.

### Assertion Strategy
- **Unit Tests:** Refactor `token-grouping.test.ts` (if it exists) or create a new one to verify the nested structure.
- **Visual Check:** Verify that the "Colors" accordion displays distinct sections for each palette.

## 5. UI/UX Specifications 🎨

- **Sub-Category Header:** 
    - Text: Uppercase, bold, slightly muted color (e.g., `gray.500`).
    - Border: Subtle top border or background tint to separate from the previous table.
- **Scannability:** Ensure the `ToCOutline` widget reflects these sub-categories (Optional: nested links in ToC).

## 6. Integration Points 🔗

- **CategoryAccordion.tsx:** Primary consumer of the new 3-level data structure.
- **TokenTable.tsx:** Stays the same, but now rendered multiple times per accordion.

## 7. Non-Goals & Constraints ⛔

- **No more than 3 levels:** Deeply nested JSON (4+ levels) will be flattened into the 3rd level.
- **No per-sub-category toggles:** Only the main category accordions can be toggled.

## 8. Open Questions ❓

- Should we show the Sub-category name in the `ToCOutline` widget?
    - *Decision:* Not for v1. Keep ToC at the Main Category level to save sidebar space.
