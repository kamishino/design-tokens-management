# 🔨 BUILD PLAN: Global Primitives Explorer

**ID:** 014
**Type:** BUILD
**Slug:** global-primitives-explorer
**Parent:** 014-S2-SPEC-global-primitives-explorer.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: Needs refactor to remove hardcoded `defaultColors`.
    - `src/utils/token-parser.ts`: Exists and is ready for use.
    - `src/components/docs/TokenTable.tsx`: Reusable UI for the new tab.
- **Dependencies:** All necessary Chakra UI v3 and React hooks are available.
- **Risks:** The frontend doesn't know the file list automatically. Mitigation: Hardcode the list of 11 base files in a constant for this task.

## 1. Data Layer Phase (Automation) 💾

- [ ] **Task 1.1: Define Base Files Constant**
  - **File:** `src/constants/base-tokens.ts`
  - **Content:** Export array: `['animation', 'breakpoints', 'colors', 'grid', 'opacity', 'radius', 'scale', 'shadows', 'spacing', 'typography', 'z-index']`.
  - **Verification:** Constant is exported correctly.

- [ ] **Task 1.2: Implement Global Fetcher Hook**
  - **File:** `src/hooks/useGlobalTokens.ts`
  - **Logic:** `useEffect` to fetch all 11 JSONs and use `parseTokensToDocs` to aggregate them into a registry.
  - **Verification:** Logging the registry shows 100+ tokens categorized.

## 2. Explorer Tab Phase 🎨

- [ ] **Task 2.1: Implement Global Explorer Tab**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Add "Global" as the first Tab.
    - Render a table showing all base tokens.
    - Remove `defaultColors` and replace with dynamic loading.
  - **Verification:** "Global" tab displays all primitive tokens correctly.

## 3. Linkage Phase (Intelligence) 🧠

- [ ] **Task 3.1: Implement Reference Matcher**
  - **File:** `src/utils/token-parser.ts`
  - **Action:** Add `findReference(hex, swatches)` function.
  - **Verification:** Unit tests for matching logic pass.

- [ ] **Task 3.2: Update Floating Bar UI**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:** 
    - Listen to current overrides.
    - Display "Ref: [id]" if a color matches a global swatch.
  - **Verification:** UI shows linkage when a base color is picked.

## 4. Final Polish ✅

- [ ] **Task 4.1: Clean up Hardcoded Styles**
  - **Action:** Remove any remaining static color lists in `TokenViewer.tsx`.
  - **Verification:** The entire explorer is now data-driven.

- [ ] **Task 4.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** No TS errors.
