# 🔨 BUILD PLAN: Premium Header Refinement

**ID:** 022
**Type:** BUILD
**Slug:** premium-header-refinement
**Parent:** 022-S2-SPEC-premium-header-refinement.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: The primary container for the header.
- **Dependencies:** All Chakra v3 snippets are available.
- **Risks:** Complex `HStack` nesting might lead to layout wrapping on smaller screens. I will use `flex="1"` strategically.

## 1. Structural Refactor Phase 🏗️

- [ ] **Task 1.1: Reorganize TokenViewer Header**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Change the main header container to a single-line `HStack`.
    - Cluster Identity: [Heading + Subtext].
    - Cluster Context: [Target Label + SelectRoot].
    - Cluster Discovery: [InputGroup + SearchBar].
    - Cluster Actions: [Studio Button + Reset + Settings].
  - **Verification:** All elements are vertically centered.

- [ ] **Task 1.2: Move Search Bar**
  - **Action:** 
    - Cut the `searchTerm` input block from `Tabs.Content value="global"`.
    - Paste it into the new "Discovery" cluster in the header.
    - Set `maxW="360px"` and `w="full"` for the search bar.
  - **Verification:** Search bar is present in the header and filters the Global tab content.

## 2. Visual Polish Phase 🎨

- [ ] **Task 2.1: Inline Project Target**
  - **Action:** 
    - Remove the `Box` wrapper around the "Project Target" label.
    - Place the label `Text` inline before the `SelectRoot`.
    - Adjust font size to `9px` and `letterSpacing="widest"`.
  - **Verification:** Target selection fits on the same line as the title.

- [ ] **Task 2.2: Standardize Spacing**
  - **Action:** 
    - Use `gap={6}` for main clusters.
    - Use `gap={2}` for buttons inside the action cluster.
    - Add a vertical `Divider` or a subtle `Box` separator between clusters.
  - **Verification:** Horizontal rhythm is consistent.

## 3. Integration & Verification Phase ✅

- [ ] **Task 3.1: Global Consistency Check**
  - **Action:** Navigate between tabs (Global, Typography, Layout).
  - **Verification:** Header remains static and functional.

- [ ] **Task 3.2: Build & Type Check**
  - **Action:** `npm run build`.
  - **Verification:** No TS or build errors.
