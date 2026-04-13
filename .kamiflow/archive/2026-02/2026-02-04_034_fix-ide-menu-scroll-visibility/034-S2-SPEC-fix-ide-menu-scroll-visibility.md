# 📋 SPEC: Fix IdeMenu Visibility on Scroll

**ID:** 034
**Type:** SPEC
**Slug:** fix-ide-menu-scroll-visibility
**Status:** DRAFT
**Reference:** `034-S1-IDEA-fix-ide-menu-scroll-visibility.md`

---

## 1. Overview 🎯

Fix the visibility issue of the `IdeMenuButton` dropdown when scrolled. The menu currently renders inside the `CategoryAccordion` DOM tree, leading to clipping or mispositioning when `position: fixed` conflicts with parent stacking contexts. We will move the menu content to a `Portal` to ensure it floats independently at the document root.

## 2. User Stories 👤

- **As a User,** I expect the "Open in IDE" menu to appear right next to the button I clicked, regardless of where I am on the page.
- **As a User,** I expect the menu to stay visible even if I have scrolled down within the list.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**IdeMenuButton Structure:**
```jsx
<AppMenuRoot>
  <MenuTrigger>...</MenuTrigger>
  <Portal>  <-- New Wrapper
    <MenuContent>
       ...Items
    </MenuContent>
  </Portal>
</AppMenuRoot>
```

### 3.2 Visual Schema

- **Z-Index:** Portal usually assigns a high z-index (1400+).
- **Positioning:** Relies on Popper.js (via Chakra's `usePopper`) to calculate `top/left`.
- **Strategy:** `fixed` (Already enforced by `AppMenuRoot`). This ensures the menu stays pinned relative to the viewport/trigger even if body scrolls, but Portal ensures it ignores parent `overflow`.

## 4. Technical Logic ⚙️

### 4.1 Portal Integration
- Import `{ Portal }` from `@chakra-ui/react`.
- Wrap `<MenuContent>` with `<Portal>`.

### 4.2 Removing CSS Hacks
- The existing `css={{ position: "fixed !important" }}` was a workaround for the nesting issue.
- With `<Portal>`, this hack is dangerous because it forces the element to viewport coordinates (0,0) or breaks Popper's `transform` logic.
- **Action:** Remove the `css` prop entirely. Let `AppMenuRoot`'s `strategy="fixed"` handle it.

## 5. Acceptance Criteria ✅

- [ ] `MenuContent` is rendered inside a Portal (check DOM, should be at end of `<body>`).
- [ ] Menu aligns correctly with the trigger button.
- [ ] Menu remains visible and aligned when the accordion list is scrolled.
- [ ] No `position: fixed !important` override in the codebase for this component.

## 6. Implementation Plan 🚀

1.  **Refactor `IdeMenuButton.tsx`:**
    - Import `Portal`.
    - Wrap `MenuContent` in `Portal`.
    - Delete `css={{ position: "fixed !important" }}`.
    - Delete `zIndex={2100}` (Portal handles it, or keep if explicit layer needed).
