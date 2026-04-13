# 📋 SPEC: Standardized Token Types & Reference UI

**ID:** 065
**Type:** SPEC
**Slug:** standardized-token-types
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a comprehensive, standardized token type system (W3C + Figma) and a visual trigger for the reference picker to improve management fidelity.

## 2. Lock 2: Schema & Type Registry 🔒

### Grouped Token Types
We will categorize the types into logical groups for the dropdown:

```typescript
const TOKEN_TYPE_GROUPS = [
  {
    label: 'Standard (W3C DTCG)',
    items: [
      { value: 'color', label: 'Color' },
      { value: 'dimension', label: 'Dimension' },
      { value: 'fontFamilies', label: 'Font Family' },
      { value: 'fontWeights', label: 'Font Weight' },
      { value: 'lineHeights', label: 'Line Height' },
      { value: 'duration', label: 'Duration' },
      { value: 'cubicBezier', label: 'Cubic Bezier' },
    ]
  },
  {
    label: 'Tokens Studio (Figma)',
    items: [
      { value: 'spacing', label: 'Spacing' },
      { value: 'borderRadius', label: 'Border Radius' },
      { value: 'borderWidth', label: 'Border Width' },
      { value: 'opacity', label: 'Opacity' },
      { value: 'boxShadow', label: 'Box Shadow' },
      { value: 'fontSizes', label: 'Font Size' },
      { value: 'letterSpacing', label: 'Letter Spacing' },
    ]
  },
  {
    label: 'Custom',
    items: [
      { value: 'other', label: 'Other / Raw' }
    ]
  }
];
```

## 3. UI/UX Refinement 🏗️

### Value Input with Docked Link Button
- **Component:** `Group` (v3) or `InputGroup` (Standard).
- **Icon:** `LuLink` (Lucide).
- **Position:** Inside the input field on the right side.
- **Action:** Triggers the `ReferencePicker` at the input's coordinates.

### Reference Picker Icons
Map new types to meaningful visual indicators:
- `borderRadius`: `LuSquare`
- `borderWidth`: `LuSquareSelect`
- `spacing`: `LuMoveHorizontal`
- `duration`: `LuClock`

## 4. Technical Strategy 🏗️

- **Dropdown Component:** Use a grouped `NativeSelect` or Chakra v3 `Select` with optgroups.
- **Reference Detection Enhancement:** The "Link" button will append a `{` to the input if it's empty, or simply open the picker at the current cursor position.
- **Compatibility:** Ensure the `$type` written to JSON matches the exact value from the dropdown to maintain schema integrity.

---

**Lock 1 Applied:** Context anchored to W3C DTCG and Tokens Studio benchmarks.
**Lock 2 Applied:** Defined the grouped type registry before refactoring the modal.
