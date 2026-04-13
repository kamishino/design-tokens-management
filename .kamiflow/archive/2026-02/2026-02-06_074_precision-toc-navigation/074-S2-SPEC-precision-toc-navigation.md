# 📋 SPEC: Precision ToC Navigation

**ID:** 074
**Type:** SPEC
**Slug:** precision-toc-navigation
**Status:** DRAFT

---

## 1. Goal 🎯

Implement high-precision row-level scrolling and pulsing feedback for the Table of Contents by injecting file-based anchor points into the `TokenTable`.

## 2. Lock 2: Schema & ID Logic 🔒

### Anchor ID Format
To ensure valid DOM IDs, we will sanitize the `sourceFile` path:
`file-[path-with-dashes]`
Example: `/tokens/global/base/colors.json` -> `file-tokens-global-base-colors-json`

### New Props for `TokenRow`
```typescript
interface TokenRowProps {
  id?: string; // For the file-based anchor
  scrollId?: string; // For the specific token-id jump (existing)
  ...
}
```

## 3. Navigation Architecture 🏗️

### A. Anchor Injection Logic (`TokenTable.tsx`)
We will track file transitions during the loop:
```typescript
{sortedTokens.map((token, index) => {
  const isFirstOfFile = index === 0 || token.sourceFile !== sortedTokens[index - 1].sourceFile;
  const fileAnchorId = isFirstOfFile ? `file-${token.sourceFile.replace(/[^a-zA-Z0-9]/g, '-')}` : undefined;
  
  return <TokenRow key={token.id} id={fileAnchorId} ... />;
})}
```

### B. Updated `scrollTo` (`ToCOutline.tsx`)
The function will now support both group-level and file-level jumps:
```typescript
const scrollTo = (type: 'semantic' | 'foundation', fileId?: string) => {
  let targetId = `section-${type}`;
  
  if (fileId) {
    const sanitizedFileId = `file-${fileId.replace(/[^a-zA-Z0-9]/g, '-')}`;
    const el = document.getElementById(sanitizedFileId);
    if (el) targetId = sanitizedFileId;
  }
  
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    flashElement(target); // New pulsing utility
  }
};
```

## 4. UI/UX Refinement 🏗️

### Pulsing Animation
- **Target:** The entire `Table.Row`.
- **Style:** Background color pulse from `blue.50` back to `transparent`.
- **Duration:** 1000ms.

### Scroll Margins
- Add `scroll-margin-top: 120px` to the rows receiving file anchors to ensure they clear the sticky headers.

## 5. Technical Strategy 🏗️

- **ID Sanitization:** Use a regex `/[^a-zA-Z0-9]/g` to ensure all file paths are safe for DOM `id` attributes.
- **Performance:** Tracking file transitions in the loop is O(1) per row, ensuring no performance regression for large tables.

---

**Lock 1 Applied:** Context anchored to the consolidated table navigation needs.
**Lock 2 Applied:** Defined the sanitized ID schema and row injection logic before implementation.
