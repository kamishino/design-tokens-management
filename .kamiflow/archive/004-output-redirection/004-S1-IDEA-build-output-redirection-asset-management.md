# 💡 IDEA: Build Output Redirection & Asset Management

**ID:** 004
**Type:** IDEA
**Slug:** build-output-redirection-asset-management
**Status:** APPROVED
**Chosen Option:** Option C (The Atomic Publisher)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `scripts/build-tokens.js` (Target for buildPath update).
    - `public/` (Vite's standard static asset folder).
    - `.gitattributes` (Confirmed missing or needs update).
    - `src/main.tsx` (Currently imports generated CSS).

- **✅ Tech Stack Confirmation:**
    - **Asset Serving:** Vite `public` folder.
    - **Git Hygiene:** `.gitattributes` for generated files.
    - **App Logic:** Dynamic `<link>` tag insertion or CSS variable injection.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** App needs to know what tokens are available (Solved via `manifest.json`).
    - **Risk:** Existing `import './assets/variables.css'` will break. Mitigation: Remove static import and implement dynamic loader.

---

## 1. The Vision 👁️

Transform the token delivery mechanism from a bundled asset into a **Dynamic Static Asset**. By moving the output to `public/tokens/` and generating a `manifest.json`, we turn the build system into a local "Token CDN". This allows the React dashboard to discover and switch between different client/project themes at runtime without needing a full app rebuild or Vite HMR processing for thousands of variables.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants build output in a place easy to observe (`public/`) and wants to automate git hygiene via `.gitattributes`.
- **Why Option C?** It provides the most scalable architecture. The `manifest.json` acts as a service discovery layer, enabling the UI to automatically populate dropdowns with all available brands/projects found in the `public` folder.

## 3. Core Problem 🚩

- **Source Pollution:** Generated CSS variables clutter the `src/` directory and trigger unnecessary Vite recompilations.
- **Discovery:** The UI currently has no easy way to programmatically know which projects have been built.
- **Git Noise:** Generated files appear in diffs and search results unless specifically marked.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Output Relocation** | **Must Have** | Build CSS to `public/tokens/[client]/[project]/`. |
| **Manifest Generator** | **Must Have** | Create `public/tokens/manifest.json` listing all built targets. |
| **Git Attributes** | **Must Have** | Set `linguist-generated` for all files in `public/tokens/`. |
| **Dynamic Loader** | **Should Have** | React logic to load CSS via `<link>` tag based on project selection. |
| **Cleanup Script** | **Should Have** | Auto-remove `src/assets/tokens/` and stale build folders. |

## 5. Technical Approach 🏗️

1.  **Git Configuration:** Create/Update `.gitattributes` to ignore `public/tokens` in PR reviews and search.
2.  **Script Update (`scripts/build-tokens.js`):**
    - Change `buildPath` to `public/tokens/...`.
    - Implement a `updateManifest()` function that appends/updates entries in `public/tokens/manifest.json`.
3.  **App Refactor:**
    - Remove the hardcoded `import './assets/variables.css'`.
    - Create a `ThemeLoader` component that fetches `manifest.json` and injects the selected project's CSS.
4.  **Refactor Artifacts:** Move/Delete old output folders.

## 6. Success Criteria ✅

- [ ] `npm run build:tokens -- --project=brand-a/app-1` creates files in `public/tokens/brand-a/app-1/`.
- [ ] `public/tokens/manifest.json` contains metadata for the built project.
- [ ] React UI can fetch the manifest and switch themes dynamically.
- [ ] `git status` shows built files but they are correctly marked as generated.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/004-S1-IDEA-build-output-redirection-asset-management.md` to create detailed specification.
