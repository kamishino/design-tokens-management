# 📋 SPEC: Sticky ToC Restoration

**ID:** 073
**Type:** SPEC
**Slug:** fix-toc-stickiness
**Status:** DRAFT

---

## 1. Goal 🎯

Fix the broken sticky behavior of the `ToCOutline` sidebar by ensuring its parent container provides a full-height scroll track.

## 2. Lock 2: Layout Schema 🔒

### Parent Layout (`TokenViewer.tsx`)
The sidebar wrapper must allow for vertical growth to enable stickiness.

```tsx
<Box w="240px" display={{ base: 'none', lg: 'block' }} alignSelf="stretch">
  <ToCOutline ... />
</Box>
```

### Sidebar Component (`ToCOutline.tsx`)
The internal sticky element needs correct viewport constraints.

```tsx
<Box 
  position="sticky" 
  top="88px" // Below main header
  maxH="calc(100vh - 120px)" // Prevent overflowing the viewport
  overflowY="auto" // Independent scroll
  ...
>
```

## 3. Implementation Logic 🏗️

### A. The "Track" Mechanics
- In CSS, `position: sticky` only works if the parent container is taller than the sticky element. 
- Currently, `align="flex-start"` on the parent `HStack` makes the sidebar wrapper as short as its content.
- By setting `alignSelf="stretch"` on the child (the sidebar wrapper), it expands to match the height of the token table content, providing the "track" required for the sidebar to slide during scroll.

## 4. Technical Strategy 🏗️

1. **Target Identification:** Locate the `ToCOutline` wrapper in `src/components/TokenViewer.tsx`.
2. **Property Injection:** Add `alignSelf="stretch"` to the wrapper `Box`.
3. **Verify Constraints:** Check `ToCOutline.tsx` to ensure `top` and `maxH` are correctly optimized for FHD screens.

---

**Lock 1 Applied:** Context anchored to the Flexbox height constraint blocking the sticky behavior.
**Lock 2 Applied:** Defined the specific layout property (`alignSelf="stretch"`) required to resolve the issue.
