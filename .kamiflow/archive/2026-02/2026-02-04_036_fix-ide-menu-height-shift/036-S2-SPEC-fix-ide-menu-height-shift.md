# 📋 SPEC: Fix IdeMenu Layout Shift (Height Increase)

**ID:** 036
**Type:** SPEC
**Slug:** fix-ide-menu-height-shift
**Status:** DRAFT
**Reference:** `036-S1-IDEA-fix-ide-menu-height-shift.md`

---

## 1. Overview 🎯

Eliminate the layout shift (height increase) observed in `CategoryAccordionItem` when the `IdeMenuButton` is clicked. This is likely caused by the `MenuRoot` or `IconButton` trigger changing its computed height in the `active` state or introducing line-height/block-formatting nuances when the menu is open.

## 2. User Stories 👤

- **As a User,** when I click the "..." menu, I expect the menu to open smoothly without the row jumping or expanding in height.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**CategoryAccordion.tsx Wrapper:**
We will enforce a "Cage" strategy.
```jsx
<Box
  opacity={...}
  height="24px"       // Strict height match for xs button
  width="24px"        // Strict width
  display="flex"      // Prevent line-height issues
  alignItems="center"
  justifyContent="center"
  onClick={e => e.stopPropagation()}
>
  <IdeMenuButton />
</Box>
```

**IdeMenuButton.tsx:**
Ensure `IconButton` doesn't have active styles that increase border width or padding.
- `size="xs"` usually means 24px height.
- Check if `variant="ghost"` adds border on active. (Usually no).
- Ensure `AppMenuRoot` doesn't wrap in a div.

## 4. Technical Logic ⚙️

### 4.1 The "Cage" Strategy
By enforcing `height="24px"` and `display="flex"` on the parent `Box` in `CategoryAccordion.tsx`, we constrain whatever rendering artifacts `IdeMenuButton` might produce. Even if the internal trigger expands, the parent box won't grow, thus preventing the Accordion Item from shifting height.

### 4.2 Vertical Align
Currently, the `HStack` aligns items. If the `IdeMenuButton` becomes slightly taller (e.g. 25px due to a sub-pixel border), it pushes the row height.
Strict height constraint fixes this.

## 5. Acceptance Criteria ✅

- [ ] Wrap `IdeMenuButton` in a strict-size `Box`.
- [ ] Row height remains constant when menu opens.
- [ ] Layout remains stable.

## 6. Implementation Plan 🚀

1.  **Modify `CategoryAccordion.tsx`:**
    - Locate the `Box` wrapping `IdeMenuButton`.
    - Add props: `height="24px"`, `width="24px"`, `display="flex"`, `alignItems="center"`, `justifyContent="center"`.
    - Ensure `transition` props are kept.

2.  **Verify:** Test opening menu.
