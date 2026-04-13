# 📋 SPEC: Native Group Restoration

**ID:** 081
**Type:** SPEC
**Slug:** restore-native-group-hover
**Status:** DRAFT

---

## 1. Goal 🎯

Restore functional sidebar action visibility by migrating to the framework-native `group` property while bypassing TypeScript definition gaps.

## 2. Lock 2: Logic Schema 🔒

### Grouped Hover Pattern
We will align with the Chakra UI v3 recommendation for "Group Hover" states.

```tsx
<HStack group={true as any}>
  <Box _groupHover={{ opacity: 1, pointerEvents: "auto" }}>
    <FileActionMenu />
  </Box>
</HStack>
```

## 3. Implementation Design 🏗️

### A. The `group` Prop
- **Type Bypass:** Since `HStack` props might not explicitly include `group` in the current `@types` version, we will use `group={true as any}`.
- **Runtime logic:** This ensures the `.chakra-group` class (or internal equivalent) is applied by the framework to enable the `_groupHover` pseudo-selector on children.

### B. Action Overlay State
- **Initial:** `opacity={0}` and `pointerEvents="none"`.
- **Hover:** `opacity: 1` and `pointerEvents: "auto"`.
- **Masking:** Ensure `bg` matches the row hover state (`blue.100` or `gray.50`).

## 4. Technical Strategy 🏗️

1. **Refactor `FileTreeNode.tsx`:** 
   - Strip `className="chakra-group"`.
   - Inject `group={true as any}` into the parent `HStack`.
2. **Visual Verification:** Ensure the `Box` container for the menu spans the right edge correctly with `zIndex={100}`.

---

**Lock 1 Applied:** Context anchored to the requirement of using the official `group` prop for hover propagation.
**Lock 2 Applied:** Defined the type-cast workaround and specific state mapping for the reveal.
