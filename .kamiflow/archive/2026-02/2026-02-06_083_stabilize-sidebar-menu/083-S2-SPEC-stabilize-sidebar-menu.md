# 📋 SPEC: Sidebar Action Menu Stabilization

**ID:** 083
**Type:** SPEC
**Slug:** stabilize-sidebar-menu
**Status:** DRAFT

---

## 1. Goal 🎯

Refactor the `FileActionMenu` to use portalled UI components, ensuring it is visible regardless of container overflow and remains pinned to its anchor during sidebar scrolling.

## 2. Lock 2: Logic & Component Schema 🔒

### Component Import Mapping
We will migrate from raw library components to local portalled wrappers.

| Legacy Component (Direct) | New Component (`../ui/menu`) |
| :--- | :--- |
| `MenuRoot` | `MenuRoot` |
| `MenuTrigger` | `MenuTrigger` |
| `MenuContent` | `MenuContent` (Auto-Portalled) |
| `MenuItem` | `MenuItem` |

### Stacking & Positioning Configuration
```tsx
<MenuRoot 
  positioning={{ 
    placement: "bottom-end", 
    offset: { mainAxis: 4, crossAxis: 0 },
    flip: true // Prevent clipping at window edges
  }}
>
```

## 3. Interaction Architecture 🏗️

### A. Viewport-Based Rendering
The local `MenuContent` wrapper utilizes a `Portal`, which removes the menu from the `FileExplorer` DOM hierarchy. This ensures that the menu is rendered at the top level of the `body`, making it immune to the sidebar's `overflow: hidden` property.

### B. Anchor Stability
By removing `strategy="fixed"` from the `MenuRoot`, we allow the underlying library (Chakra/Ark) to handle the absolute positioning calculation relative to the trigger. Within a `Portal`, this is more stable than a manually forced "fixed" strategy during scroll events.

## 4. Technical Strategy 🏗️

1. **Target:** `src/components/explorer/FileActionMenu.tsx`.
2. **Refactor:** Update imports and props. Ensure `MenuContent` doesn't have any hardcoded `position: absolute` overrides that might fight with the portal logic.
3. **Verification:** Test the "clipping" by hovering a file at the very top of the sidebar.

---

**Lock 1 Applied:** Context anchored to the drifting and clipping symptoms observed in the sidebar.
**Lock 2 Applied:** Defined the specific component mapping and portal-based rendering strategy before implementation.
