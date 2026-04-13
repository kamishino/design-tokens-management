# 📋 SPEC: Dynamic Token File Mirror

**ID:** 055
**Type:** SPEC
**Slug:** dynamic-token-file-mirror
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a dynamic file system scanner using Vite's `import.meta.glob` to automatically discover and map all JSON token source files into the File Explorer UI.

## 2. Lock 2: Schema & Interfaces 🔒

### `FileNode` (Existing, No changes needed)
We will continue using the existing interface from `src/utils/path-tree.ts`:
```typescript
export interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  fullPath: string;
  children?: FileNode[];
}
```

### Scanner Output Schema
The scanner will return a structured `FileNode[]` where the root nodes represent the top-level grouping (e.g., `global`, `clients`).

## 3. Technical Strategy 🏗️

### FS Scanner (`src/utils/fs-scanner.ts`)
- Use `import.meta.glob('/tokens/**/*.json')` to get a record of all JSON files in the `/public/tokens` (or source `tokens`) directory.
- **Note:** Since `/tokens` is at the root and also in `/public`, we must ensure we are scanning the source directory to reflect real-time changes.
- Implementation:
  ```typescript
  const modules = import.meta.glob('/tokens/**/*.json');
  const paths = Object.keys(modules); // e.g. ["/tokens/global/base/colors.json", ...]
  ```

### Tree Construction Logic
1. Start with an empty root array.
2. For each path:
   - Split by `/` and filter out empty strings.
   - Iterate through parts to build recursive `children`.
   - Identify `type: 'file'` for the last segment.
   - Construct `fullPath` for leaf nodes (e.g., `/tokens/global/base/colors.json`).

## 4. User Stories 👤

- **As a Developer,** I want to see `opacity.json` in the sidebar without manually adding it to the code, so I can inspect new token categories immediately.
- **As a Designer,** I want the sidebar to reflect the nested folder structure of the repo, so I can find client-specific tokens easily.

## 5. Edge Cases & Constraints ⚠️

- **Empty Folders:** `import.meta.glob` only finds files. Empty folders will not appear in the tree unless they contain at least one `.json` file.
- **Path Sensitivity:** The `fullPath` must be absolute from the project root (e.g., `/tokens/global/...`) to ensure `fetch()` in `TokenViewer` or `useGlobalTokens` works correctly.
- **Performance:** Globbing ~100 files is negligible, but we should memoize the tree construction to avoid overhead on every render.

---

**Lock 1 Applied:** Context anchored to `src/utils/path-tree.ts` and `tokens/` structure.
**Lock 2 Applied:** Schema confirmed. Logic defined before implementation.
