# 🔨 BUILD: Fix DOM Nesting & Custom Layout for IdeMenu

**ID:** 031
**Type:** BUILD
**Slug:** fix-dom-nesting-ide-menu
**Status:** READY
**Reference:** `031-S2-SPEC-fix-dom-nesting-ide-menu.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/CategoryAccordion.tsx`
- **Current State:** `AccordionItemTrigger` (button) contains `IdeMenuButton` (button).
- **Goal:** Unnest them. Make them siblings in a flex container.

## 2. Implementation Tasks 🔨

### Task 1: Refactor CategoryAccordionItem Structure
- [ ] **Action:** Modify `src/components/explorer/CategoryAccordion.tsx`.
  - Import `AccordionItemIndicator` from `../ui/accordion` (check if exported, if not, import from `@chakra-ui/react` directly or update `ui/accordion.tsx` to export it).
  - Update `CategoryAccordionItem` render:
    - Create a wrapper `HStack` (width="full", cursor="pointer", hover styles).
    - Inside `HStack`:
      - `<AccordionItemTrigger>` wrapping `<Heading>`.
        - Add props: `flex={1}`, `py={4}`, `px={6}`, `_hover={{ bg: 'transparent' }}`.
        - Ensure it doesn't render default indicator (might need `indicatorPlacement={null}` or similar if supported by custom wrapper, otherwise pass a prop to hide it).
      - `<IdeMenuButton />` (wrapped in Box for visibility animation).
      - `<AccordionItemIndicator>` containing `<LuChevronDown />`.
  - **Anchor:** `const CategoryAccordionItem = ...`

### Task 2: Handle Custom Indicator Export
- [ ] **Action:** Check `src/components/ui/accordion.tsx`.
  - Ensure `AccordionItemIndicator` is exported.
  - If `AccordionItemTrigger` has hardcoded indicator logic, we might need to bypass it or use the raw `Accordion.ItemTrigger`.
  - *Decision:* Use `Accordion.ItemTrigger` (raw) inside the file to avoid the custom wrapper's built-in chevron, OR modify the custom wrapper to accept `children` only.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Reload page -> No red hydration error overlay.
  - [ ] Inspect DOM -> Confirm `button` is next to `button`, not inside.
  - [ ] Visual -> Button is before chevron.
