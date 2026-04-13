# 🔨 BUILD: Precision ToC Navigation

**ID:** 074
**Type:** BUILD
**Slug:** precision-toc-navigation
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Anchor Infrastructure
- [ ] **Task 1.1:** Update `src/components/docs/TokenTable.tsx`.
  - **Action:** Refactor `TokenRow` to accept a top-level `id` prop for file anchors.
  - **Action:** Update the mapping loop to identify `isFirstOfFile` and pass the sanitized `fileAnchorId`.
  - **Style:** Add `scrollMarginTop="120px"` to the `Table.Row`.

### Phase 2: Navigation Intelligence
- [ ] **Task 2.1:** Refactor `src/components/explorer/ToCOutline.tsx`.
  - **Action:** Update `scrollTo` to accept `(type, fileId?)`.
  - **Action:** Implement sanitized ID lookups.
  - **Action:** Update the `items.map` links to pass their specific `cat.id` to the `scrollTo` function.

### Phase 3: Visual Feedback
- [ ] **Task 3.1:** Implement Row Pulsing.
  - **Action:** Create or update the `flashElement` logic to handle rows.
  - **Action:** Ensure the pulse color is distinct but subtle (`blue.50`).

### Phase 4: Validation
- [ ] **Task 4.1:** Functional Check.
  - **Check:** Click "spacing.json" -> Jump directly to the first spacing token row.
  - **Check:** Click "Semantic" group -> Jump to the top of the Semantic section.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Existing `onJump` logic uses `token-id`. This new logic uses `file-id`. Both will co-exist without conflict.
- **Anchor Point:** `TokenTable.tsx:150` - The main mapping loop.
- **Side Effect:** Adding `scroll-margin-top` to rows is safe and won't affect layout since it only impacts scroll-into-view behavior.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `074-S1-IDEA-precision-toc-navigation.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with navigation improvements.
- **Commit:** "feat: implement row-level precision scrolling for Table of Contents"

---

**Lock 3 Applied:** Checked for existing ID collisions. Confirmed that the `file-` prefix prevents overlaps with `section-` or `token-` IDs.
