# 🔨 BUILD: Fix Menu Position with Absolute Strategy

**ID:** 037
**Type:** BUILD
**Slug:** fix-menu-position-absolute
**Status:** READY
**Reference:** `037-S2-SPEC-fix-menu-position-absolute.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target:** `src/components/explorer/IdeMenuButton.tsx`
- **Current State:** Uses `AppMenuRoot` and `portalled={true}`.
- **Action:** Switch to `MenuRoot` (raw) and `absolute` strategy.

## 2. Implementation Tasks 🔨

### Task 1: Switch to Raw MenuRoot
- [ ] **Action:** Update `src/components/explorer/IdeMenuButton.tsx`.
  - Import `MenuRoot` directly from `@chakra-ui/react`.
  - Replace `<AppMenuRoot>` with `<MenuRoot positioning={{ strategy: "absolute", placement: "bottom-end" }}>`.

### Task 2: Configure MenuContent
- [ ] **Action:** Update `<MenuContent>` props.
  - Remove `portalled={true}`.
  - Add `zIndex={10}` (to float over subsequent accordion items).
  - Ensure `position: absolute` is applied (Chakra's `strategy="absolute"` usually handles this via Popper styles, but `zIndex` is needed).

## 3. Validation Plan 🧪

- **Syntax:** `tsc --noEmit`.
- **Manual Verification:**
  - [ ] Open menu -> Appears right below button.
  - [ ] Scroll list -> Menu moves WITH the button.
  - [ ] No height layout shift on row.
