# 🔨 BUILD PLAN: Token Documentation Portal

**ID:** 013
**Type:** BUILD
**Slug:** token-documentation-portal
**Parent:** 013-S2-SPEC-token-documentation-portal.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `public/tokens/manifest.json`: Need to use this for project discovery.
    - `src/App.tsx`: Current navigation logic.
- **Dependencies:** Need `react-markdown`, `remark-gfm`, `react-syntax-highlighter`.
- **Risks:** Handling deep JSON recursion for large token sets can lead to stack overflow or performance lag. Mitigation: Use iterative flattening or memoize results.

## 1. Setup Phase 🛠️

- [ ] **Task 1.1: Install Dependencies**
  - **Action:** `npm install react-markdown remark-gfm react-syntax-highlighter`
  - **Verification:** `npm list` shows new packages.

- [ ] **Task 1.2: Directory Structure**
  - **Action:** Create `src/components/docs/` and `public/docs/guidelines/`.
  - **Verification:** Folders exist.

- [ ] **Task 1.3: Create Sample Content**
  - **File:** `public/docs/guidelines/introduction.md`
  - **Action:** Write a brief intro to the Design Token system.
  - **Verification:** File is readable via fetch.

## 2. Logic Phase (TDD) 🧠

- [ ] **Task 2.1: Implement Token Parser**
  - **File:** `src/utils/token-parser.ts` and `src/utils/token-parser.test.ts`
  - **Logic:** Flatten JSON, generate `cssVariable` and `jsPath`.
  - **Verification:** `npm test` passes.

- [ ] **Task 2.2: Implement Navigation Generator**
  - **File:** `src/utils/doc-nav.ts`
  - **Logic:** Build sidebar structure from JSON keys.
  - **Verification:** Logic returns correct tree.

## 3. UI Phase (The Portal) 🎨

- [ ] **Task 3.1: Documentation Sidebar**
  - **File:** `src/components/docs/Sidebar.tsx`
  - **Action:** Render nested links for categories and markdown pages.
  - **Verification:** Sidebar reflects categories in `colors.json`.

- [ ] **Task 3.2: Token Table Component**
  - **File:** `src/components/docs/TokenTable.tsx`
  - **Action:** Display Swatch, Name, Variable, and JS path with "Copy" buttons.
  - **Verification:** Data renders correctly.

- [ ] **Task 3.3: Markdown View**
  - **File:** `src/components/docs/MarkdownView.tsx`
  - **Action:** Fetch and render `.md` files using `react-markdown`.
  - **Verification:** `introduction.md` renders with proper headings and bold text.

## 4. Integration Phase 🧩

- [ ] **Task 4.1: Refactor App Root for Routing**
  - **File:** `src/App.tsx`
  - **Action:** Add a `Docs` view mode.
  - **Verification:** Navigation between Studio, Explorer, and Docs works.

- [ ] **Task 4.2: Documentation Container**
  - **File:** `src/components/docs/DocsPortal.tsx`
  - **Logic:** Main wrapper for Sidebar + Content area.
  - **Verification:** Layout is stable and responsive.

## 5. Verification Phase ✅

- [ ] **Task 5.1: Content Verification**
  - **Action:** Select a project -> Click "Colors" -> Copy variable -> Paste into code.
  - **Verification:** Integration works end-to-end.
