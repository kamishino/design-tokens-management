# 🔨 BUILD: Fix Custom Chevron Rotation & Accordion Toggle

**ID:** 032
**Type:** BUILD
**Slug:** fix-custom-chevron-rotation
**Status:** READY
**Reference:** `032-S2-SPEC-fix-custom-chevron-rotation.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/CategoryAccordion.tsx`
- **Current Issues:**
  1. `AccordionItemIndicator` lacks `rotate` prop.
  2. `Accordion.ItemTrigger` might have styling issues causing unclickable areas (Toggle broken).

## 2. Implementation Tasks 🔨

### Task 1: Fix Chevron Rotation
- [ ] **Action:** Add `rotate={{ base: "-90deg", _open: "0deg" }}` to `<AccordionItemIndicator>`.

### Task 2: Fix Click/Toggle Area
- [ ] **Action:** Update `<Accordion.ItemTrigger>` styles.
  - Remove `width="auto"` (it limits the click area to text).
  - Add `flex={1}`, `width="full"`, `textAlign="start"`.
  - Ensure `all: 'unset'` doesn't strip essential layout props; prefer manual overrides for button styles.
  - **Critical:** The `HStack` container handles hover styles, but the `Trigger` must capture the click. Ensure `Trigger` fills the `HStack`'s flex space.

### Task 3: Verify Layout
- [ ] **Action:** Check that `IdeMenuButton` and `Indicator` stay aligned to the right.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Chevron rotates.
  - [ ] Click anywhere on the left side toggles.
