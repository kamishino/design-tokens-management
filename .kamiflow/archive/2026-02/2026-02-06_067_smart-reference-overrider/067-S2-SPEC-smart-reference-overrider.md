# 📋 SPEC: Smart Reference Overrider

**ID:** 067
**Type:** SPEC
**Slug:** smart-reference-overrider
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a "smart replace" injection logic for the token editor that prevents text concatenation when selecting references and provides a "Restore" button for original literal values.

## 2. Lock 2: State Model 🔒

### New Component State (`TokenEditModal.tsx`)
```typescript
const [previousLiteral, setPreviousLiteral] = useState<string | null>(null);
```

## 3. Logic & Behavior 🏗️

### A. Injection Logic (`handleSelectReference`)
1. **Identify Intent:** If the current `value` string does NOT contain `{` (i.e., it's a raw literal like `16px` or `#fff`), then:
   - Save current `value` to `previousLiteral`.
   - Set `value` to `{tokenName}`.
2. **Standard Fallback:** If the current `value` already contains a reference or is empty, simply append or replace the current reference block as before (but scoped to the whole input for MVP).

### B. UI Display
- **Condition:** Render only if `previousLiteral !== null`.
- **Location:** Directly below the `Value` input field.
- **Component:** `Button` (size: xs, variant: subtle).
- **Label:** `Restore original: [previousLiteral]`

### C. Reset Conditions
`previousLiteral` should be set to `null` if:
- The user manually types in the `Value` input after a reference was selected.
- The user clicks the "Restore" button.
- The modal is closed or a different token is selected for editing.

## 4. Technical Strategy 🏗️

- **String Detection:** Use a simple `.includes('{')` check to determine if the value is currently a "Reference" vs. a "Literal".
- **Visual Hierarchy:** Use a muted color for the restore button to ensure it doesn't compete with the "Save" action.

---

**Lock 1 Applied:** Context anchored to `handleSelectReference` in `TokenEditModal.tsx`.
**Lock 2 Applied:** Defined the transient state for original value caching before implementation.
