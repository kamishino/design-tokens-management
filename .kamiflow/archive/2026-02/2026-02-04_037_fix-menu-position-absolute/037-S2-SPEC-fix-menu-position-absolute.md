# 📋 SPEC: Fix Menu Position with Absolute Strategy

**ID:** 037
**Type:** SPEC
**Slug:** fix-menu-position-absolute
**Status:** DRAFT
**Reference:** `037-S1-IDEA-fix-menu-position-absolute.md`

---

## 1. Overview 🎯

Transition the `IdeMenuButton` dropdown from a Portal-based positioning strategy to a local Absolute positioning strategy. This ensures the menu remains visually anchored "right next to" the button, scrolling with it naturally, while avoiding the layout shift (height increase) issues associated with static flow rendering.

## 2. User Stories 👤

- **As a User,** I want the menu to appear immediately below the button I clicked, moving with it if I scroll.
- **As a User,** I don't want the list row to expand or jump when I open the menu.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**IdeMenuButton Structure (Target):**
```jsx
<MenuRoot positioning={{ strategy: "absolute", placement: "bottom-end" }}>
  <MenuTrigger>...</MenuTrigger>
  <MenuContent portalled={false} style={{ position: 'absolute', zIndex: 10 }}>
     ...Items
  </MenuContent>
</MenuRoot>
```

### 3.2 Visual Schema

- **Position:** `absolute` (relative to the trigger's offset parent).
- **Z-Index:** High enough to float over adjacent list items (e.g., `zIndex={10}`).
- **Overflow:** We must assume `CategoryAccordion` allows overflow, or the menu will be clipped. If clipped, we might need a hybrid approach, but the user explicitly requested this to fix "distance".

## 4. Technical Logic ⚙️

### 4.1 Bypassing AppMenuRoot
- `AppMenuRoot` forces `strategy="fixed"`. We need `absolute`.
- **Action:** Replace `AppMenuRoot` with the raw `MenuRoot` from `@chakra-ui/react` (or import it as `ChakraMenuRoot` to avoid confusion).

### 4.2 Absolute Positioning
- Remove `portalled={true}`.
- Chakra's `MenuContent` when not portalled renders in the DOM.
- By default, it might be block. We need to force `position: absolute`.
- We rely on the `MenuRoot`'s `positioning={{ strategy: 'absolute' }}` prop to tell Popper.js to calculate absolute coordinates.

### 4.3 Styles
- Add `zIndex={10}` to `MenuContent` to ensure it floats over the next accordion item.

## 5. Acceptance Criteria ✅

- [ ] Use `MenuRoot` instead of `AppMenuRoot`.
- [ ] Set `positioning={{ strategy: "absolute", placement: "bottom-end" }}`.
- [ ] Remove `portalled={true}`.
- [ ] Add `zIndex` to content.
- [ ] Menu appears attached to button.

## 6. Implementation Plan 🚀

1.  **Modify `IdeMenuButton.tsx`:**
    - Import `MenuRoot` (alias as `ChakraMenuRoot` or just use `MenuRoot` if not exported from AppMenu).
    - Replace `<AppMenuRoot>` with `<MenuRoot positioning={{ strategy: "absolute", placement: "bottom-end" }}>`.
    - Update `<MenuContent>`: remove `portalled`, add `zIndex={10}`.
