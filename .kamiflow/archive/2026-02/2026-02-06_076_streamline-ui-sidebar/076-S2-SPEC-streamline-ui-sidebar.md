# 📋 SPEC: UI Streamlining & Sidebar Power-Up

**ID:** 076
**Type:** SPEC
**Slug:** streamline-ui-sidebar
**Status:** DRAFT

---

## 1. Goal 🎯

Remove obsolete UI features (Jump to Reference, Settings UI) and enhance the `FileExplorer` with a context-aware hover action menu.

## 2. Lock 2: Schema & Interfaces 🔒

### `IdeMenuButton` -> `FileActionMenu` (Refactor)
We will rename and upgrade the component to support multiple file-based actions.

```typescript
interface FileActionMenuProps {
  filename: string; // The physical path for IDE
  displayName: string; // For "Copy Name" or labels
}
```

### `FileTreeNode` Integration
We will add the menu to the node's layout.

```tsx
<HStack role="group">
  {/* Existing Icon + Name */}
  <Box 
    opacity={0} 
    _groupHover={{ opacity: 1 }} 
    transition="opacity 0.2s"
  >
    <FileActionMenu filename={node.fullPath} displayName={node.name} />
  </Box>
</HStack>
```

## 3. Pruning Logic 🏗️

### A. JumpOn Removal
- **File:** `src/components/docs/TokenTable.tsx`.
- **Target:** Remove the `onJump` prop from `TokenTable` and `TokenRow`.
- **UI:** Delete the `HStack` containing `LuArrowUpRight` and the `token.rawValue` click handler.

### B. Settings UI Removal
- **ActivityBar.tsx:** Delete the `LuSettings` IconButton and its corresponding navigation logic.
- **TokenViewer.tsx:** Delete the `LuSettings` IconButton from the header and the `SettingsModal` declaration.
- **FileExplorer.tsx:** Remove the `case 'settings'` rendering branch.

## 4. Feature Enhancements 🏗️

### Sidebar Action Menu
- **Action 1: Open in IDE** (Existing logic, but moved).
- **Action 2: Copy Path** (New).
  - Use `navigator.clipboard.writeText(filename)`.
- **Action 3: Copy Name** (New).
  - Use `navigator.clipboard.writeText(displayName)`.

## 5. Technical Strategy 🏗️

1. **Atomic Deletion:** Carefully remove UI nodes without breaking the underlying state hooks (`useAppSettings` stays).
2. **CSS Hover Pattern:** Use Chakra v3 `role="group"` on the tree node row to trigger visibility of the action menu.
3. **Menu Strategy:** Change `IdeMenuButton` positioning to `placement="bottom-start"` to fit better in the sidebar width.

---

**Lock 1 Applied:** Context anchored to the removal of legacy features while preserving configuration data.
**Lock 2 Applied:** Defined the generic `FileActionMenu` interface before migration.
