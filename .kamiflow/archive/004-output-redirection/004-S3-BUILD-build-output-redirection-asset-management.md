# 🔨 BUILD PLAN: Build Output Redirection & Asset Management

**ID:** 004
**Type:** BUILD
**Slug:** build-output-redirection-asset-management
**Parent:** 004-S2-SPEC-build-output-redirection-asset-management.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `scripts/build-tokens.js` (Current logic).
    - `src/main.tsx` (Static CSS import).
    - `src/assets/tokens/` (Old output folder).
- **Dependencies:** Standard Node.js `fs` module is enough for manifest logic.
- **Risks:** Moving to `public/` means we must be careful with file paths in the manifest so the browser can find them.

## 1. Environment & Cleanup Phase 🚚

- [ ] **Task 1.1: Configure Git Hygiene**
  - **File:** `.gitattributes`
  - **Action:** Create file and add rules for generated tokens.
  - **Verification:** `git check-attr linguist-generated public/tokens/any.css` shows `set`.

- [ ] **Task 1.2: Cleanup Old Artifacts**
  - **Action:** Remove `src/assets/tokens/` and references.
  - **Verification:** Thư mục `src/assets/tokens/` không còn tồn tại.

## 2. Scripting Phase (Manifest & Redirection) ⚙️

- [ ] **Task 2.1: Update Build Paths**
  - **File:** `scripts/build-tokens.js`
  - **Action:** Update `buildPath` to `public/tokens/${clientId}/${projectId}/`.
  - **Verification:** Running build creates files in `public/`.

- [ ] **Task 2.2: Implement Manifest Logic**
  - **File:** `scripts/build-tokens.js`
  - **Logic:** Add `updateManifest` function to maintain `public/tokens/manifest.json`.
  - **Verification:** `public/tokens/manifest.json` is created/updated with project metadata.

## 3. UI Phase (Dynamic Loading) 🎨

- [ ] **Task 3.1: Create Token Loader Hook**
  - **File:** `src/hooks/useTokenLoader.ts`
  - **Logic:** Create a hook that injects `<link>` tag dynamically.
  - **Verification:** Test hook in isolation or simple component.

- [ ] **Task 3.2: Refactor Main Entry**
  - **File:** `src/main.tsx`
  - **Action:** Remove static CSS import.
  - **Verification:** App starts without crashing (but without styles initially).

- [ ] **Task 3.3: Implement Selection UI**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Add a dropdown to select projects from manifest and trigger the loader.
  - **Verification:** Switching project in dropdown updates the UI styles.

## 4. Verification Phase ✅

- [ ] **Task 4.1: End-to-End Build Test**
  - **Action:** Build a new project and see if it appears in the UI automatically.
  - **Verification:** New project is selectable and styles apply.
