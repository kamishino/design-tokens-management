# 📋 SPEC: High-Fidelity Token Reference Picker

**ID:** 064
**Type:** SPEC
**Slug:** token-reference-autocomplete
**Status:** DRAFT

---

## 1. Goal 🎯

Implement an intelligent, visual autocomplete picker for token references that triggers on `{` and allows users to browse and select Global Base tokens within the `TokenEditModal`.

## 2. Lock 2: Schema & Props 🔒

### `ReferencePickerProps`
```typescript
interface ReferencePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (tokenName: string) => void;
  tokens: TokenDoc[];      // The library to browse
  filterType?: string;     // Preferred type (e.g. 'color')
  searchTerm: string;      // Current text after the {
}
```

### Filtering Logic
- **Primary:** Global Base tokens only (`sourceFile.includes('/global/base/')`).
- **Secondary:** Type matching (`token.type === filterType`).
- **Tertiary:** Fuzzy string matching on `token.name`.

## 3. UI/UX Architecture 🏗️

### Trigger & Position
- **Anchor:** The "Value" Input in `TokenEditModal`.
- **Trigger:** Detection of `{` in string.
- **Positioning:** Fixed strategy below the input field using `Popover`.

### Item Component
- **Layout:** `HStack`
- **Left:** Swatch (if color) or Icon (if dimension).
- **Center:** `VStack` with `token.name` (bold) and `sourceFile` (muted tiny text).
- **Right:** Type Badge (optional, if space permits).

## 4. Interaction Flow 🧠

1. **User Types:** User enters `{` in the Value field.
2. **Picker Opens:** `ReferencePicker` appears via Portal.
3. **Refinement:** User continues typing; the picker filters the list in real-time.
4. **Selection:** User clicks an item or presses Enter (optional).
5. **Injection:** The string in the input is updated to replace the partial `{...` with the full `{canonical.name}`.
6. **Persistence:** Picker closes automatically.

## 5. Technical Strategy 🏗️

- **Portal usage:** Mandatory to escape Modal z-index constraints.
- **Performance:** Use `useMemo` for the filtered list.
- **Selection Utility:** A small helper to find the index of the cursor and replace only the reference segment of the string.

---

**Lock 1 Applied:** Context anchored to `TokenEditModal.tsx` and W3C token references.
**Lock 2 Applied:** Defined picker interface and hierarchical filtering rules before UI creation.
