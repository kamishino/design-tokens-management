# 📋 SPEC: Fix Menu Positioning Context

**ID:** 038
**Type:** SPEC
**Slug:** fix-menu-positioning-context
**Status:** DRAFT
**Reference:** `038-S1-IDEA-fix-menu-positioning-context.md`

---

## 1. Overview 🎯

Fix the menu positioning issue by establishing a proper stacking context. The `MenuRoot` component from Chakra is a logical wrapper (Fragment-like or just Context provider) and does not create a DOM node. To use `absolute` positioning effectively, we must wrap the `MenuTrigger` and `MenuContent` in a `Box` with `position: relative`.

## 2. User Stories 👤

- **As a User,** I want the "..." menu to be physically attached to the button, ensuring it never drifts away or misaligns due to complex parent layouts.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**IdeMenuButton Structure (Target):**
```jsx
<MenuRoot positioning={{ strategy: "absolute", placement: "bottom-end" }}>
  <Box position="relative">  <-- NEW CONTEXT
     <MenuTrigger>...</MenuTrigger>
     <MenuContent portalled={false} style={{ position: 'absolute', top: '100%', right: 0, zIndex: 10 }}>
        ...
     </MenuContent>
  </Box>
</MenuRoot>
```

### 3.2 Visual Schema

- **Anchor:** `Box position="relative"` (wraps trigger).
- **Popup:** `MenuContent position="absolute"` (inside anchor).
- **Alignment:** Top-right corner of content aligns with Bottom-right corner of anchor.

## 4. Technical Logic ⚙️

### 4.1 Relative Wrapper
- Chakra's `Menu` usually uses Popper.js. Popper needs a reference element.
- If `MenuContent` is NOT portalled, it renders in the DOM next to the trigger.
- If we want `absolute` positioning relative to the trigger *without* relying on Popper's transforms (or to help Popper), the parent must be `relative`.
- **Critical:** If we use `positioning={{ strategy: 'absolute' }}`, Popper adds `position: absolute` and `transform(...)` to the content.
- **However:** If Popper fails (e.g. inside scroll container), manual CSS `top: 100%` is a fallback.
- **User Request:** "MenuContent should be absolute and MenuRoot should be relative".
  - This implies we might want to bypass Popper's complex logic and just use CSS.
  - BUT `MenuRoot` manages open state.
  - We will keep `MenuRoot` but wrap children in `Box relative`.

### 4.2 Content Style
- `position: absolute`
- `zIndex: 10`
- `minW: 180px`
- `right: 0` (align right edge)
- `top: 2` (spacing)

## 5. Acceptance Criteria ✅

- [ ] `MenuRoot` wraps a `Box position="relative"`.
- [ ] `MenuContent` is inside that Box.
- [ ] `MenuContent` has `position="absolute"`.
- [ ] Menu aligns perfectly with the button.

## 6. Implementation Plan 🚀

1.  **Refactor `IdeMenuButton.tsx`:**
    - Import `Box`.
    - Wrap `MenuTrigger` and `MenuContent` in `<Box position="relative">`.
    - Update `MenuContent` props: `position="absolute"`, `top="full"`, `mt="2"`, `right="0"`.
    - Ensure `portalled={false}` remains.
