# 🔨 BUILD: FloatingLab Layout Optimization

**ID:** 030
**Type:** BUILD
**Slug:** floating-lab-layout-optimization
**Status:** READY
**Reference:** `030-S2-SPEC-floating-lab-layout-optimization.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target File:** `src/components/playground/FloatingLab.tsx`
- **Current State:**
  - Container has `minW="850px"`.
  - Font Picker is in the far right `HStack` with the Apply button.
  - Grouping is loose.
- **Goal:** Refactor layout to match the 5-zone semantic structure defined in SPEC.

## 2. Implementation Tasks 🔨

### Task 1: Update Container Styling
- [ ] **Action:** Modify the root `Box` component props.
  - Remove `minW="850px"`, `w="auto"`.
  - Add `w="fit-content"`, `maxW="95vw"`, `px={6}`.
  - Ensure `position="fixed"` and centering transform remain.
  - **Anchor:** `return ( <Box position="fixed" ...`

### Task 2: Reorganize Layout Groups
- [ ] **Action:** Refactor the children of the main `HStack`.
  - **Group 1 (History):** Keep as is.
  - **Divider:** Keep.
  - **Group 2 (Colors):** Keep the `map` loop for semantic channels.
  - **Divider:** Add new divider after Colors.
  - **Group 3 (Typography):**
    - Create `HStack gap={4}`.
    - Move `TypeScaleSelector` here.
    - Move `FontExplorer` (Popover) here (extract from bottom of file).
  - **Divider:** Add new divider after Typography.
  - **Group 4 (Validation):**
    - Wrap the "Main Contrast" `VStack` in its own group.
  - **Spacer:** Keep `Box flex={1}`.
  - **Group 5 (Actions):**
    - Keep only the `Apply` button here.
  - **Anchor:** Inside the main `HStack`.

### Task 3: Verify & Polish
- [ ] **Action:** Check for visual regression.
  - Ensure all dividers have consistent height (`h="24px"`) and color (`bg="gray.200"`).
  - Ensure gaps between groups are consistent.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`
- **Functional:**
  - [ ] Verify Font Picker still works in new location.
  - [ ] Verify Layout expands correctly (no text wrapping).
  - [ ] Verify "Apply" button is accessible at the end.
