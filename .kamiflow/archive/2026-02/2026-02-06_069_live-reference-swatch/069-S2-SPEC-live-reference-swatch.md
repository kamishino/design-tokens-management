# 📋 SPEC: Live Reference Swatch & Inspector

**ID:** 069
**Type:** SPEC
**Slug:** live-reference-swatch
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a real-time color resolver for the Token Edit Modal that supports hierarchical reference resolution (Project > Client > Global) and provides visual/textual status feedback.

## 2. Lock 2: Data Model & Schema 🔒

### Resolution Result Interface
```typescript
interface ResolutionResult {
  isValid: boolean;
  value: string;        // The terminal resolved color (hex/rgb)
  sourceFile: string;   // Path of the terminal token
  status: 'literal' | 'reference' | 'broken' | 'invalid-color';
  message: string;      // The text to show in the UI
}
```

## 3. Hierarchy Logic 🏗️

When resolving a name like `color.blue.500`, we will build a `tokenMap` where collisions are resolved using these rules (highest to lowest priority):

1. **Current Project:** `sourceFile.includes(targetPath.split('/projects/')[0] + '/projects/')`
2. **Current Client:** `sourceFile.includes(targetPath.split('/projects/')[0])` (excluding the project subfolder if different)
3. **Global:** `sourceFile.includes('/global/')`

**Implementation Note:** We will pre-calculate this prioritized map whenever `globalTokens` or `targetPath` changes.

## 4. UI Layout 🏗️

### Swatch Area
- **Visibility:** Show `Box` swatch ONLY if `result.status === 'literal' | 'reference'` AND `result.isValid`.
- **Styling:** Maintain existing `40px x 40px` dimensions.

### Status Helper Text
- **Component:** `Field.HelperText`.
- **Conditionals:**
  - **Reference Success:** "Linked to: [filename] ([resolvedValue])" (Color: gray.500)
  - **Broken Ref:** "⚠️ Reference '[name]' not found in current scope." (Color: red.500)
  - **Invalid Color:** "⚠️ Resolved value '[value]' is not a valid CSS color." (Color: red.500)
  - **Literal Success:** No message (keep it clean).

## 5. Technical Strategy 🏗️

- **Color Validation:** Use `culori.formatHex(culori.parse(val))` to verify if a string is a valid color.
- **Reference Extraction:** Use `extractReferences(value)[0]` to identify if the user is attempting a link.
- **Memoization:** Wrap the entire resolution logic in a `useMemo` dependent on `value`, `globalTokens`, and `targetPath`.

---

**Lock 1 Applied:** Context anchored to hierarchical override logic and `culori` validation.
**Lock 2 Applied:** Defined the `ResolutionResult` schema to drive the UI state.
