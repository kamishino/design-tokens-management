# 🔨 BUILD: Fix IdeMenu Visibility on Scroll

**ID:** 034
**Type:** BUILD
**Slug:** fix-ide-menu-scroll-visibility
**Status:** READY
**Reference:** `034-S2-SPEC-fix-ide-menu-scroll-visibility.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/IdeMenuButton.tsx`
- **Current State:** `MenuContent` has `css={{ position: "fixed !important" }}`. No Portal.
- **Action:** Add Portal, remove CSS hack.

## 2. Implementation Tasks 🔨

### Task 1: Add Portal Wrapper
- [ ] **Action:** Update `src/components/explorer/IdeMenuButton.tsx`.
  - Import `Portal` from `@chakra-ui/react`.
  - Wrap the existing `<MenuContent>` component with `<Portal>`.

### Task 2: Remove CSS Overrides
- [ ] **Action:** Update `src/components/explorer/IdeMenuButton.tsx`.
  - Remove `css={{ position: "fixed !important" }}` prop from `MenuContent`.
  - Remove `zIndex={2100}` (Portal default is sufficient, usually 1400, or let standard stacking handle it).

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Scroll down the list.
  - [ ] Click "..." menu.
  - [ ] Verify menu appears next to button, not cut off.
