# 📋 SPEC: Fix ToC Sticky & Scroll Navigation

**ID:** 039
**Type:** SPEC
**Slug:** fix-toc-sticky-scroll
**Status:** DRAFT
**Reference:** `039-S1-IDEA-fix-toc-sticky-scroll.md`

---

## 1. Overview 🎯

Address two issues affecting the Table of Contents (ToC) utility:
1.  **Sticky Positioning:** Ensure the ToC sidebar stays pinned to the viewport during scrolling by correcting flex alignment on the parent container.
2.  **Scroll Anchor:** Ensure clicking ToC links correctly scrolls to the target `AccordionItem`. We will fix ID generation mismatches and use `scrollMarginTop` to account for the sticky header.

## 2. User Stories 👤

- **As a User,** I want the "File Outline" sidebar to follow me as I scroll down a long list of tokens.
- **As a User,** when I click a file name in the Outline, the main view should scroll instantly to that file's section, positioning it clearly at the top.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 ID Schema (Standardization)

To ensure reliable scrolling, we will standardize the ID generation logic across `ToCOutline` and `CategoryAccordion`.

**Logic:**
`id = "category-" + categoryId.replace(/\./g, "-")`

**Example:**
- File: `brand.colors.json`
- ID: `category-brand-colors-json`

### 3.2 Visual Schema

**Parent Layout (TokenViewer):**
```jsx
<HStack alignItems="flex-start" gap={8}>
  <Box flex={1}>
     {/* Main Content */}
  </Box>
  <Box width="240px">
     {/* Sticky Sidebar */}
     <ToCOutline />
  </Box>
</HStack>
```

## 4. Technical Logic ⚙️

### 4.1 Sticky Fix
- **Problem:** If `HStack` defaults to `alignItems="stretch"`, the Sidebar `Box` grows to match the Content `Box`. `position: sticky` only works *within* the scrollable range of the parent. If parent == element height, it can't move.
- **Solution:** Set `alignItems="start"` on the parent `HStack` in `TokenViewer.tsx`.

### 4.2 Scroll Fix
- **Problem:** `AccordionItem` might not accept the `id` prop correctly if the underlying component overrides it, OR the logic `replace('.', '-')` only replaces the *first* dot if using string replace (need regex or `replaceAll`).
- **Solution:**
  - Wrap `AccordionItem` in a `div` or `Box` with the ID to guarantee targeting.
  - Update `scrollIntoView` options to `{ block: 'start', behavior: 'smooth' }`.
  - Add `scrollMarginTop="100px"` to the target Box to account for the sticky header (approx 88px + padding).

## 5. Acceptance Criteria ✅

- [ ] `ToCOutline` container stops moving when scrolling past content (Sticky works).
- [ ] Clicking a link in ToC scrolls the page.
- [ ] The target section aligns near the top of the viewport (not under the header).
- [ ] ID generation handles multiple dots correctly.

## 6. Implementation Plan 🚀

1.  **Refactor `TokenViewer.tsx`:**
    - Add `alignItems="start"` to the main layout `HStack` (or Grid).

2.  **Refactor `CategoryAccordion.tsx`:**
    - Improve ID logic: `category.id.split('.').join('-')` or `replaceAll`.
    - Move `id` prop to a wrapper `Box` around `AccordionItem` (safest) OR ensure `AccordionItem` passes it to the DOM root.
    - Add `scrollMarginTop="120px"` to the target element.

3.  **Refactor `ToCOutline.tsx`:**
    - Update `scrollTo` logic to match the new ID generation.
    - Change `block: 'center'` to `block: 'start'`.
