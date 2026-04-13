# 📋 SPEC: Sidebar Visibility: Z-Index & Opacity Force

**ID:** 079
**Type:** SPEC
**Slug:** force-sidebar-action-visibility
**Status:** DRAFT

---

## 1. Goal 🎯

Ensure the sidebar's `FileActionMenu` trigger is visibly rendered on hover by increasing its stacking priority and using robust CSS visibility properties.

## 2. Lock 2: Style Schema 🔒

### Action Container Styles (`FileTreeNode.tsx`)
We will update the `Box` wrapping the `FileActionMenu` with the following properties:

| Property | Idle State | Hover State (`_groupHover`) |
| :--- | :--- | :--- |
| **Opacity** | `0` | `1` |
| **Visibility** | `hidden` | `visible` |
| **Z-Index** | `100` | `100` |
| **Background** | `transparent` | `isActive ? "blue.100" : "gray.50"` |

## 3. Interaction Architecture 🏗️

### A. Repaint Enforcement
By adding `visibility: "visible"` to the hover state, we force the browser to include the element in the render tree's painting phase, which resolves issues where `opacity: 1` alone fails to reveal an element due to layout complexity.

### B. Masking Logic
The `bg` property on hover will use a solid color (matching the row's hover state) to ensure the technical action button sits on top of any truncated filename text without transparency artifacts.

## 4. Technical Strategy 🏗️

1. **Update `FileTreeNode.tsx`:** Modify the absolute `Box` container.
2. **Standardize ID usage:** Ensure `filename={node.fullPath || node.id}` is correctly passed to the menu.
3. **Transition Sync:** Maintain the `transition="all 0.1s"` to ensure the reveal feels smooth but responsive.

---

**Lock 1 Applied:** Context anchored to the user's suggestion of z-index and the "invisible but clickable" symptom.
**Lock 2 Applied:** Defined the specific CSS state mapping for idle vs. hover before implementation.
