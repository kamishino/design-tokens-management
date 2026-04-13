# 🔨 BUILD PLAN: Global Primitives UI Enhancement (Accordion & Search)

**ID:** 015
**Type:** BUILD
**Slug:** global-primitives-ui-enhancement
**Parent:** 015-S2-SPEC-global-primitives-ui-enhancement.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: Contains the current raw table view for Global tokens.
    - `src/components/ui/accordion.tsx`: Recently installed via Chakra CLI.
- **Dependencies:** `react-icons` is likely needed for the mass toggle and search icons (already in project).
- **Risks:** Directly modifying the `globalTokens` render logic in `TokenViewer.tsx` might break the existing tab structure if not handled within a sub-component.

## 1. Logic & Grouping Phase 🧠

- [ ] **Task 1.1: Implement Grouping Utility**
  - **File:** `src/utils/token-grouping.ts`
  - **Logic:** 
    - Create a map of file origins to logical categories.
    - Function `groupTokensByCategory(tokens: TokenDoc[]): TokenCategory[]`.
  - **Verification:** Unit test confirms correct grouping of `grid` and `spacing`.

- [ ] **Task 1.2: Implement Search Filter**
  - **Logic:** Update the grouping logic to support an optional `search` string.
  - **Verification:** Search "blue" filters the tokens before grouping.

## 2. Component Refactoring Phase 🎨

- [ ] **Task 2.1: Category Accordion Component**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** 
    - Use `AccordionRoot`, `AccordionItem` from Chakra ui snippets.
    - Implement local state for `openItems` to support mass toggles.
    - Handle empty state (No results) within the item body.
  - **Verification:** Renders 4 logical sections correctly.

- [ ] **Task 2.2: Table of Contents Widget**
  - **File:** `src/components/explorer/ToCOutline.tsx`
  - **Action:** 
    - Render a sticky sidebar with links like `#category-colors`.
    - Style with hover effects and active state indicator.
  - **Verification:** Clicking a link scrolls the parent container.

## 3. Integration Phase 🧩

- [ ] **Task 3.1: Update TokenViewer UI**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:**
    - Add Search Input at the top of the Global tab.
    - Add "Expand All" / "Collapse All" button group.
    - Mount the `ToCOutline` and `CategoryAccordion`.
  - **Verification:** The "Global Primitives" tab follows the new 2-column layout.

- [ ] **Task 3.2: Default State Logic**
  - **Action:** Ensure `openItems` includes `['colors']` by default on mount.
  - **Verification:** "Colors" is expanded when switching to the Global tab.

## 4. Final Polish ✅

- [ ] **Task 4.1: Responsive Check**
  - **Action:** Ensure the ToC outline hides or moves on mobile screens.
  - **Verification:** Tablet/Mobile views are clean.

- [ ] **Task 4.2: Performance Audit**
  - **Action:** Type rapidly in the search box.
  - **Verification:** No perceptible typing lag (memoize filtered results if needed).
