# 📋 SPEC: Sidebar Hover Fix & Folder Actions

**ID:** 077
**Type:** SPEC
**Slug:** fix-sidebar-hover-actions
**Status:** DRAFT

---

## 1. Goal 🎯

Restructure the `FileTreeNode` layout to use an absolute-positioned action menu, ensuring it is visible on hover even for long filenames, and extend support to folder nodes.

## 2. Lock 2: Layout Schema 🔒

### `FileTreeNode` Row Structure
We will transition from a flexible horizontal stack to a relative-absolute overlay pattern.

```typescript
// Container
<HStack 
  position="relative" 
  role="group" 
  overflow="hidden" // Clip text behind the menu
>
  // Primary Content (Icon + Text)
  <HStack flex={1} pr="32px"> // Reserved space for the menu
     ...
  </HStack>

  // Action Overlay
  <Box 
    position="absolute" 
    right="0" 
    top="0" 
    bottom="0"
    display="flex"
    alignItems="center"
    px={2}
    bg="transparent" // Will change on hover
    _groupHover={{ 
      bg: isActive ? "blue.100" : "gray.50",
      opacity: 1 
    }}
    opacity={0}
    transition="all 0.1s"
  >
    <FileActionMenu ... />
  </Box>
</HStack>
```

## 3. Interaction Design 🏗️

### A. The "Ghost" Background
To ensure the text behind the menu doesn't bleed through, the action container will have a solid background color matching the row's hover state (`gray.50` or `blue.100` if active).

### B. Universal Actions
The `FileActionMenu` will now be rendered for every node, regardless of `isFolder`.
- **Folders:** Support "Open in IDE" (opens folder) and "Copy Path".
- **Files:** Full existing support.

## 4. Technical Strategy 🏗️

1. **Space Reservation:** Add `pr="32px"` to the inner content stack. This ensures that even with `lineClamp`, the text respects the area where the action button will appear.
2. **Event Bubble Protection:** Maintain the `onClick={(e) => e.stopPropagation()}` on the menu container to prevent triggering folder toggles or file selections.
3. **Z-Index Management:** Set `zIndex={5}` on the action box to keep it above the text but below any global overlays.

---

**Lock 1 Applied:** Context anchored to the "Untouchable/Invisible" hover bug in the current flex layout.
**Lock 2 Applied:** Defined the absolute overlay pattern and space reservation rules before implementation.
