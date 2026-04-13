# 🔨 BUILD: Fix ToC Sticky & Scroll Navigation

**ID:** 039
**Type:** BUILD
**Slug:** fix-toc-sticky-scroll
**Status:** READY
**Reference:** `039-S2-SPEC-fix-toc-sticky-scroll.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target 1:** `src/components/TokenViewer.tsx` (Layout Parent)
- **Target 2:** `src/components/explorer/CategoryAccordion.tsx` (Scroll Target)
- **Target 3:** `src/components/explorer/ToCOutline.tsx` (Sidebar Trigger)

## 2. Implementation Tasks 🔨

### Task 1: Enable Sticky Behavior
- [ ] **Action:** Update `src/components/TokenViewer.tsx`.
  - Locate the parent layout container (likely `HStack` or `Flex` wrapping `CategoryAccordion` and `ToCOutline`).
  - Add `alignItems="flex-start"` (or `start`).

### Task 2: Fix ID Target & Scroll Margin
- [ ] **Action:** Update `src/components/explorer/CategoryAccordion.tsx`.
  - In `CategoryAccordionItem`, verify where `id` is applied.
  - Change ID logic to: `category.id.replace(/\./g, '-')` to replace ALL dots.
  - Add `scrollMarginTop="120px"` to the element with the ID.
  - If `AccordionItem` swallows the ID (due to Zag logic), wrap it in a `<Box id={...} scrollMarginTop="120px" width="full">`.

### Task 3: Update Scroll Logic
- [ ] **Action:** Update `src/components/explorer/ToCOutline.tsx`.
  - Match ID logic: `id.replace(/\./g, '-')`.
  - Update `scrollIntoView({ block: 'start', behavior: 'smooth' })`.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Scroll down -> Sidebar sticks.
  - [ ] Click link -> Scrolls to top of section (with padding for header).
