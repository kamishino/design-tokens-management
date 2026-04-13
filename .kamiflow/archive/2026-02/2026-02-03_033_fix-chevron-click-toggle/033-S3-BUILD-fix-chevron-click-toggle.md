# 🔨 BUILD: Fix Chevron Click Toggle

**ID:** 033
**Type:** BUILD
**Slug:** fix-chevron-click-toggle
**Status:** READY
**Reference:** `033-S2-SPEC-fix-chevron-click-toggle.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/CategoryAccordion.tsx`
- **Current State:** `AccordionItemIndicator` is a standalone sibling.
- **Action:** Wrap it in `Accordion.ItemTrigger`.

## 2. Implementation Tasks 🔨

### Task 1: Wrap Chevron in Trigger
- [ ] **Action:** Update `src/components/explorer/CategoryAccordion.tsx`.
  - Locate the `<AccordionItemIndicator>` block.
  - Wrap it in `<Accordion.ItemTrigger>`.
  - Add inline style: `all: 'unset', display: 'flex', cursor: 'pointer', alignItems: 'center'`.
  - **Note:** Keep the `rotate` prop on the `AccordionItemIndicator`, NOT the trigger.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Click chevron -> Toggle.
  - [ ] Click title -> Toggle.
