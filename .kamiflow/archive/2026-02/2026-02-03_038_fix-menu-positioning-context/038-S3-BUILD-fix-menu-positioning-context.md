# 🔨 BUILD: Fix Menu Positioning Context

**ID:** 038
**Type:** BUILD
**Slug:** fix-menu-positioning-context
**Status:** READY
**Reference:** `038-S2-SPEC-fix-menu-positioning-context.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/IdeMenuButton.tsx`
- **Current State:** `MenuRoot` -> `MenuTrigger` + `MenuContent`.
- **Action:** Add `Box position="relative"` wrapper.

## 2. Implementation Tasks 🔨

### Task 1: Add Positioning Context
- [ ] **Action:** Update `src/components/explorer/IdeMenuButton.tsx`.
  - Import `Box` from `@chakra-ui/react`.
  - Inside `MenuRoot`, wrap children with `<Box position="relative">`.
  - Update `<MenuContent>`:
    - Add `position="absolute"`.
    - Add `top="100%"`.
    - Add `right="0"`.
    - Add `marginTop="2"` (or `mt="2"`).
    - Ensure `portalled={false}` and `zIndex={10}` are kept.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Open menu -> Positions correctly.
  - [ ] Resize window -> Stays anchored.
