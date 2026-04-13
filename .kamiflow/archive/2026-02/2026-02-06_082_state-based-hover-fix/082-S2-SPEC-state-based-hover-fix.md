# 📋 SPEC: State-Based Hover Reliability Fix

**ID:** 082
**Type:** SPEC
**Slug:** state-based-hover-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a manual hover state in the `FileTreeNode` component to ensure 100% reliable background transitions and action menu visibility, bypassing browser-level CSS pseudo-class delays.

## 2. Lock 2: State & Prop Schema 🔒

### New Component State
```typescript
const [isHovered, setIsHovered] = useState(false);
```

### Dynamic Styling Mapping
We will calculate styles based on the combination of `isActive` and `isHovered`:

| State | Background Color | Action Menu Opacity |
| :--- | :--- | :--- |
| **Active** | `blue.50` | `1` (if hovered) \| `0` |
| **Hovered (Inactive)** | `gray.50` | `1` |
| **Idle** | `transparent` | `0` |

## 3. Interaction Architecture 🏗️

### A. Event Propagation
We will attach listeners to the root `HStack` container:
- `onMouseEnter`: Sets `isHovered` to `true`.
- `onMouseLeave`: Sets `isHovered` to `false`.

### B. Selection Logic
The `onClick` handler (which triggers `handleClick`) remains unchanged, but the `bg` will now react to `isHovered` instantly without waiting for the click-re-render cycle.

## 4. Technical Strategy 🏗️

1. **Refactor `FileTreeNode.tsx`:**
   - Remove the `_hover` and `{...group}` props.
   - Inject `useState` and update the `HStack` props.
2. **Action Overlay Sync:**
   - Update the action `Box` to use `opacity={isHovered ? 1 : 0}` and `pointerEvents={isHovered ? "auto" : "none"}`.
3. **Consistency:** Ensure folders and files share this identical state logic.

---

**Lock 1 Applied:** Context anchored to the "Desync" bug between browser CSS and React state.
**Lock 2 Applied:** Defined the specific state-to-style mapping to ensure visual consistency.
