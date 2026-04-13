# 📋 SPEC: Reference Picker Metadata Overhaul

**ID:** 071
**Type:** SPEC
**Slug:** reference-picker-metadata
**Status:** DRAFT

---

## 1. Goal 🎯

Enhance the `ReferencePicker` UI to display the terminal `resolvedValue` of each token alongside its source file, providing immediate technical context during the search process.

## 2. Lock 2: Schema & Data Mapping 🔒

### Token Metadata Transformation
We will format the secondary information block using the following logic:

```typescript
const getMetadataLabel = (token: TokenDoc) => {
  const filename = token.sourceFile.split('/').pop();
  const value = typeof token.resolvedValue === 'object' 
    ? JSON.stringify(token.resolvedValue) 
    : String(token.resolvedValue);
  
  return { filename, value };
};
```

## 3. UI/UX Refinement 🏗️

### High-Fidelity Metadata Row
- **Layout:** `HStack` with tight gaps.
- **Components:**
  - **Filename:** `Text` (Standard font, gray.400).
  - **Separator:** `Text` (Bullet character `•`, gray.300).
  - **Terminal Value:** `Text` (Monospace font, blue.400/gray.400 based on type).
- **Interactive State:** Ensure the entire row remains muted to maintain focus on the primary token name.

## 4. Technical Strategy 🏗️

1. **Memoization:** Ensure the metadata calculation doesn't trigger on every scroll by keeping the logic inside the existing `filtered.map` loop in `ReferencePicker.tsx`.
2. **Font Consistency:** Use `'Space Mono', monospace` for values to align with the Inspector Overlay's aesthetic.
3. **Truncation:** Apply `lineClamp={1}` to both name and value to prevent the dropdown from expanding horizontally on long reference paths.

---

**Lock 1 Applied:** Context anchored to existing `TokenDoc` structure and `ReferencePicker` layout.
**Lock 2 Applied:** Defined the metadata string construction logic before UI implementation.
