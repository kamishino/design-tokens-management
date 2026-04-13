# 📋 SPEC: Sidebar Visibility: Native Group Fix

**ID:** 080
**Type:** SPEC
**Slug:** native-group-hover-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Restore full interactivity and visibility to the sidebar action menu by migrating to Chakra UI v3's native `group` property.

## 2. Lock 2: Logic Schema 🔒

### Parent Interaction Prop
We will replace `role="group"` with the modern `group` prop on the root `HStack` of the tree node.

### Action Container State Mapping (`FileTreeNode.tsx`)
We will switch from `visibility` to a `pointer-events` based strategy for better browser compatibility and smoother transitions.

| Property | Idle State | Hover State (`_groupHover`) |
| :--- | :--- | :--- |
| **Opacity** | `0` | `1` |
| **Pointer Events** | `none` | `auto` |
| **Z-Index** | `100` | `100` |
| **Background** | `transparent` | `isActive ? "blue.100" : "gray.50"` |

## 3. Interaction Architecture 🏗️

### A. Group Propagation
The `group` prop ensures the `.chakra-group` class is attached to the parent, which is the specific anchor required for the `_groupHover` selector to function in Chakra UI v3.

### B. Event Handling
By setting `pointerEvents="none"` in the idle state, we ensure the invisible button doesn't intercept clicks meant for the filename. On hover, we flip it to `"auto"` to restore interaction.

## 4. Technical Strategy 🏗️

1. **Update `FileTreeNode.tsx`:** Refactor the `HStack` and the overlay `Box`.
2. **Remove Redundant Attributes:** Strip the generic `role="group"`.
3. **Transition Sync:** Ensure the transition remains tight (`0.1s`) for an "instant" professional feel.

---

**Lock 1 Applied:** Context anchored to the framework-specific selector requirements of Chakra v3.
**Lock 2 Applied:** Defined the specific state transitions for opacity and pointer-events before implementation.
