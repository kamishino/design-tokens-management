# 🏭 SPECIFICATION: Global Primitives UI Enhancement (Accordion & Search)

**ID:** 015
**Type:** SPEC
**Slug:** global-primitives-ui-enhancement
**Parent:** 015-S1-IDEA-global-primitives-ui-enhancement.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Engine with excellent observability.
- **Core Painkiller:** Navigating a vast library of primitive tokens without structural grouping or search capabilities.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **search for a specific token name** so that I can quickly verify its value without scrolling.
  - _Acceptance:_ A search input filters tokens by name or value across all categories.
- **Story:** As a **Developer**, I want to **see tokens grouped by logical categories** so that the system structure is clear.
  - _Acceptance:_ Tokens are grouped into Accordions: Colors, Typography & Scale, Layout & Spacing, etc.
- **Story:** As a **Power User**, I want to **instantly jump to a category** so that I can save time when navigating large token sets.
  - _Acceptance:_ A Table of Contents (ToC) outline provides direct links to each category.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Grouped Tokens Model
export interface TokenCategory {
  id: string; // Internal id for anchor/accordion
  title: string; // Visual title
  sourceFiles: string[]; // List of files contributing to this category
  tokens: TokenDoc[]; // Filtered tokens
}

// 2. Search Result State
export interface SearchState {
  term: string;
  filteredCategories: TokenCategory[];
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `groupTokens(tokens: TokenDoc[]): TokenCategory[]`
  - *Logic:* Maps raw tokens into merged categories (e.g., Spacing + Grid -> "Layout").
- **Component:** `ToCOutline(categories: TokenCategory[])`
  - *Logic:* Renders a list of internal links to each category ID.
- **Component:** `CategoryAccordion(categories: TokenCategory[], searchValue: string)`
  - *Logic:* Wraps `src/components/ui/accordion.tsx` with expansion controls.

## 4. Business Logic & Workflows 🧠

1.  **Grouping Logic (Smart Merge):**
    - Categories map:
        - `colors` -> "Colors"
        - `typography`, `scale` -> "Typography & Scaling"
        - `spacing`, `grid`, `breakpoints` -> "Layout & Spacing"
        - `radius`, `shadows`, `opacity`, `animation`, `z-index` -> "Effects & Utilities"

2.  **Expansion Control:**
    - Use `useState<string[]>` to track open accordion values.
    - `Expand All`: set state to all category IDs.
    - `Collapse All`: set state to `[]`.

3.  **Search Workflow:**
    - Input change -> Filter `globalTokens` based on `name` or `value`.
    - Recalculate `TokenCategory[]` with filtered tokens.
    - If a category's `tokens.length === 0`, keep the section but show "No results found for '[term]'" in the body.

4.  **Navigation (ToC):**
    - Each accordion item has an ID: `category-[id]`.
    - Clicking a ToC link uses `element.scrollIntoView({ behavior: 'smooth' })`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Grouping Accuracy:** Ensure tokens from `grid.json` end up in the "Layout & Spacing" category.
- **TC-2: Search Filtering:** Search "500" -> Only tokens containing "500" (like `neutral.500`) should appear in the results.
- **TC-3: Default Open:** Verify that on initial render, the `colors` category ID is present in the open items state.

### Assertion Strategy
- **Unit Tests:** For the `groupTokens` and filtering logic.
- **Manual Verification:** Confirm smooth scrolling and expansion behavior in the browser.

## 5. UI/UX Specifications 🎨

- **Layout:**
    - Right side (75%): Search bar + Mass Toggles + Accordion list.
    - Left side (25%): Sticky ToC Widget.
- **Search Bar:** Prominent input with a "Clear" button.
- **Accordion:** Clean borders, prominent titles with token counts (e.g., "Colors (48)").

## 6. Integration Points 🔗

- **TokenViewer.tsx:** The main host for these improvements.
- **useGlobalTokens.ts:** Providing the raw stream of tokens.

## 7. Non-Goals & Constraints ⛔

- **No Editing:** Still read-only.
- **No Complex Regex Search:** Simple string matching only.

## 8. Open Questions ❓

- Should we show the full path in the search result?
    - *Decision:* Yes, keep the `TokenDoc.name` which shows the full dot notation.
