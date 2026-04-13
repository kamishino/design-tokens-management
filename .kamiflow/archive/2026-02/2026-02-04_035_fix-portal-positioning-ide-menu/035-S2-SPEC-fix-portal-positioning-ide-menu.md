# 📋 SPEC: Fix Portal Positioning for IdeMenu

**ID:** 035
**Type:** SPEC
**Slug:** fix-portal-positioning-ide-menu
**Status:** DRAFT
**Reference:** `035-S1-IDEA-fix-portal-positioning-ide-menu.md`

---

## 1. Overview 🎯

Fix the menu positioning issue where the content is rendered unpositioned at the end of the document (causing scroll expansion) instead of floating next to the trigger. This was caused by manually wrapping `MenuContent` in a `Portal`, which likely detached it from the internal positioning context (Popper.js) managed by `MenuRoot`.

## 2. User Stories 👤

- **As a User,** I want the menu to appear right next to the "..." button, not invisible or at the bottom of the page.
- **As a User,** I don't want the page height to jump/expand when I open a menu.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**IdeMenuButton Structure (Target):**
```jsx
<AppMenuRoot>
  <MenuTrigger>...</MenuTrigger>
  <MenuContent portalled={true}>  <-- Use prop instead of wrapper
     ...Items
  </MenuContent>
</AppMenuRoot>
```

### 3.2 Visual Schema

- **Positioning:** Calculated by Chakra/Popper relative to Trigger.
- **Context:** `fixed` strategy (from `AppMenuRoot`).
- **Container:** Portal (handled internally by Chakra via `portalled` prop).

## 4. Technical Logic ⚙️

### 4.1 Remove Manual Portal
- The manual `<Portal>` wrapper around `MenuContent` breaks the ref passing required for positioning.
- Chakra's `MenuContent` usually has a `portalled` prop (default `true` in v3? or needs explicit set).
- If `portalled={true}` is set, it renders into a Portal automatically while keeping the positioning refs intact.

### 4.2 Height Issue Fix
- The "height increase" confirms that the content was appended to `body` but lacked `position: absolute/fixed` styles, so it flowed as a block element.
- Restoring the internal portal logic will ensure the correct styles (`position: fixed`, `top`, `left`, `transform`) are applied.

## 5. Acceptance Criteria ✅

- [ ] Remove manual `<Portal>` wrapper.
- [ ] Add `portalled={true}` (or check if default) to `<MenuContent>`.
- [ ] Menu appears next to trigger.
- [ ] Menu stays visible on scroll (due to `strategy: fixed` + Portal).

## 6. Implementation Plan 🚀

1.  **Modify `IdeMenuButton.tsx`:**
    - Remove `Portal` import and wrapper.
    - Add `portalled={true}` to `MenuContent`.
    - Keep `minW` prop.
