# 📋 SPEC: Sidebar Visibility & Overflow Fix

**ID:** 078
**Type:** SPEC
**Slug:** fix-sidebar-overflow-hover
**Status:** DRAFT

---

## 1. Goal 🎯

Correct the `FileTreeNode` layout by removing the restrictive `overflow: hidden` on the root row and ensuring the hover-reveal action menu is correctly triggered and visible.

## 2. Lock 2: Layout Refactor Schema 🔒

### A. Root Container (`HStack`)
- **Change:** Remove `overflow="hidden"`.
- **Reason:** For absolute-positioned children to be visible outside the calculated height/width of their parents, the parent must not have `overflow: hidden` (unless it's deliberate clipping).

### B. Content Wrapper (`HStack`)
- **Change:** Maintain `flex={1}` and `overflow="hidden"`.
- **Reason:** This moves the truncation logic to the sub-container, ensuring the filename is cut off *before* it reaches the 32px area reserved for the action menu.

### C. Action Overlay (`Box`)
- **Change:** Ensure `zIndex={10}` and a solid background on `_groupHover`.
- **Reason:** Ensures the button sits clearly on top of any text tails.

## 3. Intersection Logic 🏗️

### Group Hover Propagation
We will ensure the `role="group"` is properly recognized. 

```tsx
<HStack role="group" position="relative"> 
  <HStack flex={1} overflow="hidden" pr="32px">
     <Text lineClamp={1}>Long Filename...</Text>
  </HStack>
  <Box 
    position="absolute" 
    right="0"
    opacity={0}
    _groupHover={{ opacity: 1, bg: "inherit" }}
  >
    ...
  </Box>
</HStack>
```

## 4. Technical Strategy 🏗️

1. **Remove Restrictive CSS:** Delete `overflow="hidden"` from the root `HStack` in `FileTreeNode.tsx`.
2. **Local Truncation:** Ensure the inner `HStack` (which wraps Icon + Text) handles its own overflow.
3. **Background Sync:** Set the `bg` of the absolute-positioned action box to match the hover state of the row (`gray.50` or `blue.100`) to prevent visual artifacts.

---

**Lock 1 Applied:** Context anchored to the specific `overflow: hidden` and `_groupHover` failures reported.
**Lock 2 Applied:** Defined the local-overflow strategy to preserve truncation while enabling overlays.
