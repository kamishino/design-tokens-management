# 🏭 SPECIFICATION: Build Output Redirection & Asset Management

**ID:** 004
**Type:** SPEC
**Slug:** build-output-redirection-asset-management
**Parent:** 004-S1-IDEA-build-output-redirection-asset-management.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Move output to `public/` for better isolation and dynamic loading.
- **Core Painkiller:** Complexity in managing generated assets within `src/` and lack of discovery for built projects.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **build output to be in the `public/` folder** so that I can easily inspect files and serve them as static assets.
  - _Acceptance:_ CSS variables for `brand-a/app-1` are found at `public/tokens/brand-a/app-1/variables.css`.
- **Story:** As a **DevOps Engineer**, I want **generated files to be marked in Git** so that they don't pollute code reviews or search results.
  - _Acceptance:_ `.gitattributes` contains rules for the `public/tokens` directory.
- **Story:** As a **UI Developer**, I want a **manifest file** that lists all available projects so that the dashboard can automatically populate its selection UI.
  - _Acceptance:_ `public/tokens/manifest.json` is updated every time a new project is built.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Token Manifest Model (public/tokens/manifest.json)
export interface TokenManifest {
  version: string; // e.g. "1.0.0"
  lastUpdated: string; // ISO Timestamp
  projects: {
    [projectKey: string]: { // projectKey = "client/project"
      name: string;
      client: string;
      project: string;
      path: string; // e.g. "/tokens/brand-a/app-1/variables.css"
      files: string[];
    };
  };
}

// 2. Zod Schema for Manifest Validation
import { z } from 'zod';

export const ManifestSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(),
  projects: z.record(z.object({
    name: z.string(),
    client: z.string(),
    project: z.string(),
    path: z.string(),
    files: z.array(z.string())
  }))
});
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `updateManifest(projectPath: string, files: string[]): void` (Internal to `build-tokens.js`)
  - *Logic:* Read existing `manifest.json`, add/update entry, write back.
- **Component:** `ThemeSelector` (React)
  - Props: `onSelect(projectKey: string)`
- **Hook:** `useTokenLoader(projectKey: string)`
  - Logic: Injects a `<link rel="stylesheet">` into the document head and removes the previous one.

## 4. Business Logic & Workflows 🧠

1.  **Git Attributes Setup:**
    - Create `.gitattributes` in root.
    - Add: `public/tokens/** linguist-generated=true` and `public/tokens/** -diff`.

2.  **Build Script Refactor (`scripts/build-tokens.js`):**
    - Update `buildPath` to use `public/tokens/`.
    - After `await sd.buildAllPlatforms()`, call `updateManifest`.
    - Implement `updateManifest` using `fs.readFileSync` and `fs.writeFileSync`.

3.  **UI Refactor:**
    - Remove `import './assets/variables.css'` from `src/main.tsx`.
    - Implement a `useTokenLoader` hook in `src/hooks/useTokenLoader.ts`.
    - Use this hook in `src/App.tsx` or a new `Layout` component.

4.  **Cleanup:**
    - Script to delete `src/assets/tokens/` and `src/assets/variables.css`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Manifest Integrity:** Build `client-a/proj-1` twice -> Ensure only one entry exists in `manifest.json`.
- **TC-2: Manifest Structure:** Verify `manifest.json` matches `ManifestSchema`.
- **TC-3: Dynamic Load:** Verify `<link>` tag points to correct URL after selection change.

### Assertion Strategy
- **Unit Tests:** Test the manifest update logic using a mock file system if possible, or temporary test folders.
- **Visual Check:** CSS variables should apply to the UI when a project is selected.

## 5. UI/UX Specifications 🎨

- **Theme Switcher:** A simple `Select` component at the top of the `TokenViewer` to switch between built projects found in the manifest.

## 6. Integration Points 🔗

- **Vite:** Serves the `public` folder automatically.
- **Style Dictionary:** Generates the raw assets that the manifest tracks.

## 7. Non-Goals & Constraints ⛔

- **No Remote Fetching:** Manifest is currently local-only (within `public/`).
- **No Automatic Cleanup of unused build folders:** (Maybe in Task 005).

## 8. Open Questions ❓

- Should we version the manifest?
    - *Decision:* Yes, keep a simple `version` field for future compatibility.
