# 🔨 BUILD: Fix Portal Positioning for IdeMenu

**ID:** 035
**Type:** BUILD
**Slug:** fix-portal-positioning-ide-menu
**Status:** READY
**Reference:** `035-S2-SPEC-fix-portal-positioning-ide-menu.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/IdeMenuButton.tsx`
- **Current State:** Wraps `MenuContent` in `<Portal>`.
- **Action:** Unwrap it, use `portalled` prop.

## 2. Implementation Tasks 🔨

### Task 1: Refactor IdeMenuButton
- [ ] **Action:** Update `src/components/explorer/IdeMenuButton.tsx`.
  - Remove `Portal` import.
  - Remove `<Portal>` wrapper tag.
  - Add `portalled={true}` prop to `<MenuContent>`. (If TS error, check `MenuContentProps`, might be `portal={true}` or default).
  - *Self-Correction:* Chakra v3 `MenuContent` might use `portal` prop instead of `portalled`. Check or try `portalled` first (common in v3/Zag).

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Click menu -> appears correctly.
  - [ ] Scroll -> stays visible (portal).
  - [ ] No scroll bar jump.
