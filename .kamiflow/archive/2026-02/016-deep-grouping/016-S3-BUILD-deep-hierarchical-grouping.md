# 🔨 BUILD PLAN: Deep Hierarchical Grouping

**ID:** 016
**Type:** BUILD
**Slug:** deep-hierarchical-grouping
**Parent:** 016-S2-SPEC-deep-hierarchical-grouping.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/utils/token-grouping.ts`: Current 1-level logic with a mapping bug (`'colors'` vs `'color'`).
    - `src/components/explorer/CategoryAccordion.tsx`: UI only supports a flat list of tokens per category.
- **Dependencies:** No new dependencies required.
- **Risks:** Changing the data model of `TokenCategory` will break the existing `CategoryAccordion` until it is also refactored.

## 1. Logic & Data Model Phase (TDD) 🧠

- [ ] **Task 1.1: Update Token Category Interfaces**
  - **File:** `src/utils/token-grouping.ts`
  - **Action:** Update `TokenCategory` and add `SubCategory` interface as per SPEC.
  - **Verification:** TypeScript compiles after interface changes (though logic might be broken).

- [ ] **Task 1.2: Fix Category Mapping**
  - **File:** `src/utils/token-grouping.ts`
  - **Action:** Update `CATEGORY_MAP` keys (e.g., `'colors'` -> `'color'`).
  - **Verification:** Tokens with path starting with `color` no longer fall into "Effects".

- [ ] **Task 1.3: Implement Nested Grouping Logic (TDD)**
  - **File:** `src/utils/token-grouping.test.ts`
  - **Action:** Write tests verifying that `color.neutral.50` ends up in `mainCategory: colors` and `subCategory: neutral`.
  - **Verification:** `npm test` fails.

- [ ] **Task 1.4: Refactor groupTokensByCategory**
  - **File:** `src/utils/token-grouping.ts`
  - **Logic:** 
    - Use a nested reduce or map to build the `Category -> SubCategory` tree.
    - Sort sub-categories, keeping "base" or "General" at the top.
  - **Verification:** `npm test` passes.

## 2. UI Refactoring Phase 🎨

- [ ] **Task 2.1: Update CategoryAccordion Component**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** 
    - Update to iterate over `category.subCategories`.
    - Render a `VStack` with `Heading` (for sub-category) and `TokenTable`.
  - **Verification:** UI displays grouped tables instead of one long table.

- [ ] **Task 2.2: Style Sub-Category Headers**
  - **Action:** Apply professional styling to sub-headers (uppercase, muted colors).
  - **Verification:** Visual hierarchy is clear.

## 3. Integration & Verification Phase ✅

- [ ] **Task 3.1: Verify Search Integration**
  - **Action:** Search for a specific sub-category name (e.g., "blue").
  - **Verification:** Only matching sub-categories and tokens remain visible.

- [ ] **Task 3.2: Final Build**
  - **Action:** `npm run build`
  - **Verification:** No TS errors.
