# 🔨 BUILD PLAN: Token Explorer UI Alignment & Sticky Outline

**ID:** 023
**Type:** BUILD
**Slug:** token-explorer-ui-alignment
**Parent:** 023-S2-SPEC-token-explorer-ui-alignment.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/docs/TokenTable.tsx`: Current table with auto-width columns.
    - `src/components/explorer/ToCOutline.tsx`: Current sticky widget with 100px offset.
- **Dependencies:** Standard Chakra v3 properties.
- **Risks:** The `Table.Root` might need `tableLayout="fixed"` to strictly respect percentage widths if content overflows.

## 1. Table Phase (Alignment) 🎨

- [ ] **Task 1.1: Standardize TokenTable Columns**
  - **File:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Apply `w="60px"` to the Swatch column header.
    - Apply `w="30%"` to the Token Name column header.
    - Apply `w="20%"` to the Value column header.
    - Ensure `Text` inside cells has `lineClamp={1}`.
  - **Verification:** Columns align across different table instances.

## 2. Navigation Phase (Sticky) 🏗️

- [ ] **Task 2.1: Update ToC Offset**
  - **File:** `src/components/explorer/ToCOutline.tsx`
  - **Action:** Change `top` value from `100px` to `88px`.
  - **Verification:** Outline aligns perfectly with the sticky header gap.

- [ ] **Task 2.2: Add Scroll Margin**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** Add `scrollMarginTop="90px"` to `AccordionItem`.
  - **Verification:** Clicking ToC links doesn't hide headers under the glassmorphism bar.

## 3. Integration Phase ✅

- [ ] **Task 3.1: Visual Audit**
  - **Action:** Rapidly scroll and switch tabs.
  - **Verification:** UI is stable and scannable.

- [ ] **Task 3.2: Build Check**
  - **Action:** `npm run build`.
  - **Verification:** No TS errors.
