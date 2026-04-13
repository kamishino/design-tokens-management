# 🔨 BUILD PLAN: Hierarchical Restructuring & Smart Build

**ID:** 003
**Type:** BUILD
**Slug:** hierarchical-restructuring-smart-build
**Parent:** 003-S2-SPEC-hierarchical-restructuring-smart-build.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `tokens/client/` and `tokens/project/` exist but are flat.
    - `scripts/build-tokens.js` uses a hardcoded `hierarchy` array.
- **Dependencies:** `style-dictionary`, `glob`, `yargs` (need to install for CLI args).
- **Risks:** The current build script will break immediately upon moving files. Mitigation: Perform refactoring and script update in one go.

## 1. Refactoring Phase 🚚

- [ ] **Task 1.1: Create New Directory Structure**
  - **Action:** Create `tokens/clients/brand-a/projects/app-1`
  - **Verification:** `ls tokens/clients/brand-a/projects/app-1`

- [ ] **Task 1.2: Migrate Existing Tokens**
  - **Action:**
    - Move `tokens/client/brand-a.json` -> `tokens/clients/brand-a/theme.json`
    - Move `tokens/client/dark.json` -> `tokens/clients/brand-a/dark.json` (assuming dark is client-wide for now)
    - Move `tokens/project/app.json` -> `tokens/clients/brand-a/projects/app-1/overrides.json`
  - **Verification:** Source folders `tokens/client` and `tokens/project` are empty.

- [ ] **Task 1.3: Cleanup Old Folders**
  - **Action:** Remove `tokens/client`, `tokens/project`, and `tokens/global/base.json` (redundant with `tokens/global/base/*.json`).
  - **Verification:** Root `tokens/` only contains `global/` and `clients/`.

## 2. Smart Build Logic Phase (TDD) 🧠

- [ ] **Task 2.1: Install CLI Argument Parser**
  - **Action:** `npm install yargs`
  - **Verification:** `npm list yargs`

- [ ] **Task 2.2: Implement Lineage Resolver (TDD)**
  - **File:** `src/utils/lineage.test.ts`
  - **Action:** Write tests for `resolveLineage("brand-a/app-1")` expecting correct glob array.
  - **Verification:** `npm test` fails.

- [ ] **Task 2.3: Implement resolveLineage Logic**
  - **File:** `src/utils/lineage.ts`
  - **Action:** Implement function to build the 3-layer source array.
  - **Verification:** `npm test` passes.

## 3. Build Script Integration 🔗

- [ ] **Task 3.1: Update build-tokens.js**
  - **File:** `scripts/build-tokens.js`
  - **Action:**
    - Import `resolveLineage`.
    - Use `yargs` to parse `--project`.
    - Loop through lineage paths to set Style Dictionary `source`.
    - Update `buildPath` to `src/assets/tokens/[client]/[project]/`.
  - **Verification:** `node scripts/build-tokens.js --project=brand-a/app-1` runs without error.

## 4. Verification Phase ✅

- [ ] **Task 4.1: Verify Merged Output**
  - **Action:** Inspect `src/assets/tokens/brand-a/app-1/variables.css`.
  - **Verification:** Check if `--brandPrimary` is correctly overridden by the project level.

- [ ] **Task 4.2: Test Missing Project Layer**
  - **Action:** Run build for a non-existent project (but existing client).
  - **Verification:** Script should fallback to Global + Client or show a clear warning.
