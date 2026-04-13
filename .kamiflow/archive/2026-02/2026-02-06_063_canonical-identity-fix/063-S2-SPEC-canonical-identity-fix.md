# 📋 SPEC: Canonical Token Identity

**ID:** 063
**Type:** SPEC
**Slug:** canonical-identity-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Redefine the `TokenDoc.id` to be globally unique by prepending the source file path, resolving React key collisions and enabling unambiguous CRUD operations.

## 2. Lock 2: Identity Schema 🔒

### Canonical Format
`[ID] = [sourceFilePath]:[dotNotationPath]`

### Example
- **Global:** `/tokens/global/base/colors.json:bg.surface`
- **Client:** `/tokens/clients/brand-a/app-1/colors.json:bg.surface`

### `TokenDoc` Interface Alignment
```typescript
export interface TokenDoc {
  id: string;           // NEW: "/tokens/global/base/colors.json:bg.surface"
  name: string;         // UNCHANGED: "bg.surface" (for UI display)
  path: string[];       // ["bg", "surface"]
  sourceFile: string;   // "/tokens/global/base/colors.json"
  // ... other fields
}
```

## 3. Data Flow Evolution 🏗️

### A. Parsing (`token-parser.ts`)
- The parser now receives the `sourceFile` path.
- **Change:** `id` generation logic:
  ```typescript
  id: `${sourceFile}:${currentPath.join('.')}`
  ```

### B. Graph Enrichment (`token-graph.ts`)
- **References:** Tokens link to each other using the generic `name` (e.g. `{color.blue.500}`).
- **Resolution:** The graph builder must resolve these generic names to the correct `id` based on project hierarchy or global precedence.
- **Note:** For now, we will maintain the generic matching for `references` but use unique `id` for DOM/React management.

### C. UI Rendering (`TokenTable.tsx`)
- `Table.Row` key will use the new unique `id`.
- Tooltip/Inspector will use the unique `id`.

## 4. CRUD Integration 🏗️

### Edit/Delete Handlers
When a user clicks "Edit," the `TokenDoc` passed to the Modal will have the unique `id`.
The Modal will need to split the `id` to extract the correct `tokenPath` for the API call.

```typescript
const [filePath, tokenPath] = token.id.split(':');
```

## 5. Technical Strategy 🏗️

- **Separator Choice:** Use `:` as the separator between file path and token path as it is a valid URL/ID character and unlikely to appear within the paths themselves.
- **Strict Equality:** Continue using strict equality for filtering, as IDs are now truly unique.

---

**Lock 1 Applied:** Context anchored to `token-parser.ts` and React error log.
**Lock 2 Applied:** Defined composite ID schema before refactoring.
