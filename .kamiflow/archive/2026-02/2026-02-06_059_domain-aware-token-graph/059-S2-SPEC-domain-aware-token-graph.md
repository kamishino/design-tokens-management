# 📋 SPEC: Domain-Aware Token Graph

**ID:** 059
**Type:** SPEC
**Slug:** domain-aware-token-graph
**Status:** DRAFT

---

## 1. Goal 🎯

Ensure 100% token visibility and unique file identification by loading all JSON files and using their full relative paths as primary identifiers in the dependency graph.

## 2. Lock 2: Schema & Interfaces 🔒

### `TokenDoc` Identity Update
The `sourceFile` property in `TokenDoc` will transition from a simple filename to a **Project-Relative Path**.

```typescript
// Old sourceFile: "colors.json"
// New sourceFile: "/tokens/clients/brand-a/app-1/colors.json"
```

### `FileCategory` Update
The `id` field in `FileCategory` must match the full path to enable strict filtering in the UI.

## 3. Data Flow 🏗️

1. **Scanner:** `getDynamicTokenFiles()` provides a list of all JSON paths.
2. **Hook:** `useGlobalTokens` fetches every path in the list.
3. **Parser:** `parseTokensToDocs(json, [], fullPath)` is called, where `fullPath` is the unique key.
4. **Graph:** `enrichTokensWithLineage` builds relationships across all loaded tokens.
5. **UI:** `TokenViewer` filters categories where `cat.id === selectedProject`.

## 4. UI Requirements 🏗️

### Header Component
- **Display:** Show the full `selectedProject` path.
- **Breadcrumbs:** (Optional) Split the path by `/` for a visual trail.

### Table Categorization
- **Title:** The `FileCategory.title` should remain the formatted filename (e.g., "Colors"), while the `id` remains the path for logical mapping.

## 5. Technical Strategy 🏗️

- **Normalization:** Ensure all paths start with `/tokens/` to match sidebar selections.
- **Safety:** Use `encodeURI`/`decodeURI` if paths contain special characters or spaces (though unlikely in this repo).
- **Performance:** Memoize the category grouping to prevent re-calculating the entire graph on simple search input.

---

**Lock 1 Applied:** Context anchored to `useGlobalTokens` and `TokenViewer` filtering logic.
**Lock 2 Applied:** Identity schema redefined to use full paths before implementation.
