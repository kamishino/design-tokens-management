# 📋 SPEC: Figma-Inspired Token CRUD Studio

**ID:** 062
**Type:** SPEC
**Slug:** token-crud-studio
**Status:** DRAFT

---

## 1. Goal 🎯

Implement full CRUD (Create, Read, Update, Delete) functionality for design tokens with a Figma-inspired interface and direct-to-file synchronization.

## 2. Lock 2: Schema & API 🔒

### Token Editor Schema
Used for both creation and updates:
```typescript
interface TokenEditorState {
  name: string;
  value: string;
  type: 'color' | 'spacing' | 'fontSize' | 'fontWeight' | 'lineHeight' | 'opacity' | 'dimension' | 'other';
  description: string;
  path: string[]; // Nested hierarchy keys
}
```

### Expanded Persistence API (`POST /api/save-token`)
We will update the payload to be path-aware:
```json
{
  "targetPath": "/tokens/global/base/colors.json", // Absolute path from root
  "tokenPath": "color.brand.primary",             // Dot notation key
  "valueObj": {
    "$value": "#3B82F6",
    "$type": "color",
    "$description": "Updated via Studio"
  },
  "action": "update" // or "create" or "delete"
}
```

## 3. UI/UX Components 🏗️

### Mode Switcher (Header)
- **Component:** `SegmentedControl` or `Tabs` variant in `TokenViewer.tsx`.
- **Labels:** `Read-Only` (Default) | `Manage`.

### Token Editor Modal (`TokenEditModal.tsx`)
- **Fidelity:** Large Dialog with vertical stacking.
- **Fields:**
  - `Name`: Text input (Autocompletes dot notation).
  - `Type`: `Select` with Figma Token Studio standard types.
  - `Value`: Text input. If Type is 'color', show a small swatch preview.
  - `Description`: Textarea.

### Table Enhancements (`TokenTable.tsx`)
- **Row Actions:** 
  - If `editMode`: Replace Copy icons with `LuPencil` (Edit) and `LuTrash2` (Delete).
- **Interactive Headers:**
  - If `editMode`: Show `LuPlusCircle` next to the Category title to trigger "Create in this category".

## 4. Technical Strategy 🏗️

### Backend Refactor (`vite-plugin-sync-tokens.ts`)
- Remove the strict `overrides.json` targeting.
- Implement a `resolveTargetPath(path)` utility to ensure writes are restricted to the `tokens/` directory for security.
- Handle "Delete" by using the `delete` keyword on the JSON object before writing back to disk.

### Frontend Synchronization
- Use a `syncing` state in the UI to show a loading spinner on the Save button.
- Trigger a global context refresh (re-fetch manifest or glob) after a successful save to update the UI instantly.

## 5. User Stories 👤

- **As a Developer,** I want to toggle into "Manage" mode to quickly add a new spacing token without leaving my browser or opening VS Code.
- **As a Designer,** I want to delete an obsolete color token and know that it is physically removed from the JSON source of truth.

---

**Lock 1 Applied:** Context anchored to existing Vite plugin and Chakra v3 Modal patterns.
**Lock 2 Applied:** Defined data structures for the editor and persistence API before building UI.
