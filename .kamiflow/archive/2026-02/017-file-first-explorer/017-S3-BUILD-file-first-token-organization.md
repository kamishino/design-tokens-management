# 🔨 BUILD PLAN: File-First Token Organization (Atomic Explorer)

**ID:** 017
**Type:** BUILD
**Slug:** file-first-token-organization
**Parent:** 017-S2-SPEC-file-first-token-organization.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/utils/token-parser.ts`: Needs update to accept `sourceFile`.
    - `src/hooks/useGlobalTokens.ts`: Needs update to pass `sourceFile`.
    - `src/utils/token-grouping.ts`: Current logical grouping needs to be replaced by file-based grouping.
- **Dependencies:** `react-icons` (for VS Code/Code icon).
- **Risks:** The absolute path `D:\Tools\design-tokens-management` is fixed. I will place it in a constant for easy modification.

## 1. Data Layer Refactor Phase 💾

- [ ] **Task 1.1: Update TokenDoc Interface**
  - **File:** `src/utils/token-parser.ts`
  - **Action:** Add `sourceFile: string` to `TokenDoc` and update `parseTokensToDocs` signature.
  - **Verification:** TypeScript compiles.

- [ ] **Task 1.2: Update useGlobalTokens Hook**
  - **File:** `src/hooks/useGlobalTokens.ts`
  - **Action:** Pass the current filename (e.g., `colors.json`) into `parseTokensToDocs`.
  - **Verification:** Logging tokens show `sourceFile` correctly assigned.

## 2. Grouping Logic Phase (TDD) 🧠

- [ ] **Task 2.1: Refactor Grouping Utility**
  - **File:** `src/utils/token-grouping.ts`
  - **Logic:** 
    - Function `groupTokensByFile(tokens: TokenDoc[], search: string): FileCategory[]`.
    - Handle singleton suppression logic (detecting 1 vs N sub-categories).
  - **Verification:** `npm test` (with updated test file).

- [ ] **Task 2.2: Implement Editor Link Helper**
  - **File:** `src/utils/token-grouping.ts`
  - **Logic:** Construct `vscode://` URL.
  - **Verification:** Helper returns correct URL format.

## 3. UI Refactoring Phase 🎨

- [ ] **Task 3.1: Update CategoryAccordion Component**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** 
    - Update props to use `FileCategory[]`.
    - Render the "Open in VS Code" icon button in the header.
    - Implement the singleton check: skip sub-headers if count is 1.
  - **Verification:** UI is cleaner; `grid.json` has no nested header.

- [ ] **Task 3.2: Update TokenViewer Integration**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Update the use of grouping logic.
  - **Verification:** Explorer loads successfully with file-based accordions.

## 4. Final Polish ✅

- [ ] **Task 4.1: Icon & Style Cleanup**
  - **Action:** Add a nice code icon (LuCode or SiVisualstudiocode) to the headers.
  - **Verification:** Professional look and feel.

- [ ] **Task 4.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** No TS errors.
