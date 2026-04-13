# 🔨 BUILD PLAN: Detached Floating IDE Controller

**ID:** 024
**Type:** BUILD
**Slug:** detached-floating-ide-controller
**Parent:** 024-S2-SPEC-detached-floating-ide-controller.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/explorer/CategoryAccordion.tsx`: Currently uses an `HStack` with the button as a sibling.
    - `src/components/explorer/IdeMenuButton.tsx`: Already handles `e.stopPropagation()`.
- **Dependencies:** Standard Chakra v3 properties.
- **Risks:** Absolute positioning might cause overlap if the accordion title is extremely long. I will add extra right-padding to the trigger to prevent this.

## 1. Refactor Phase 🏗️

- [ ] **Task 1.1: Restructure Accordion Header**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** 
    - Add `position="relative"` and `role="group"` to the header `HStack`.
    - Change `AccordionItemTrigger` to fill the entire row (`flex={1}`).
    - Wrap the `IdeMenuButton` in a `Box` with `position="absolute"`, `right={6}`, `top="50%"`, and `transform="translateY(-50%)"`.
  - **Verification:** Visual check that the button is now "floating" on the far right.

- [ ] **Task 1.2: Implement Hover Logic**
  - **Action:** 
    - Set initial state of the button wrapper to `opacity={0}` and `visibility="hidden"`.
    - Add `_groupHover={{ opacity: 1, visibility: "visible" }}`.
    - Add `transition="all 0.2s"`.
  - **Verification:** Button only appears when the row is hovered.

## 2. Refinement Phase ✨

- [ ] **Task 2.1: Prevent Content Overlap**
  - **Action:** Add `pr="100px"` (or similar) to the `AccordionItemTrigger` internal container to ensure title text doesn't go under the button.
  - **Verification:** Long titles are truncated or wrap before reaching the button zone.

- [ ] **Task 2.2: Ensure Click Integrity**
  - **Action:** Verify that clicking the button opens the menu, and clicking the space around the button still toggles the accordion.
  - **Verification:** Event propagation is correctly isolated.

## 3. Final Verification ✅

- [ ] **Task 3.1: Visual Audit**
  - **Action:** Check alignment across all 11+ categories.
  - **Verification:** All IDE menus align in a perfect vertical line.

- [ ] **Task 3.2: Production Build**
  - **Action:** `npm run build`.
  - **Verification:** No TS or build errors.
