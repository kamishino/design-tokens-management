# 🔨 BUILD: Fix IdeMenu Layout Shift (Height Increase)

**ID:** 036
**Type:** BUILD
**Slug:** fix-ide-menu-height-shift
**Status:** READY
**Reference:** `036-S2-SPEC-fix-ide-menu-height-shift.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/CategoryAccordion.tsx`
- **Current State:** `Box` wrapper has `opacity` and `visibility` transitions but no fixed dimensions.
- **Action:** Add "Cage" dimensions.

## 2. Implementation Tasks 🔨

### Task 1: Enforce Strict Sizing on Wrapper
- [ ] **Action:** Update `src/components/explorer/CategoryAccordion.tsx`.
  - Locate the `Box` surrounding `<IdeMenuButton />`.
  - Add `height="24px"`, `width="24px"`.
  - Add `display="flex"`, `alignItems="center"`, `justifyContent="center"`.
  - This ensures that whatever happens inside `IdeMenuButton` (e.g. `IconButton` active state changes), the wrapper stays fixed, preventing parent flex expansion.

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Click menu -> Row height stable.
