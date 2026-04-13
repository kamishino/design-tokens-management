# 🔨 BUILD: High-Performance Outline Observer

**ID:** 072
**Type:** BUILD
**Slug:** outline-observer-navigation
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Infrastructure & Anchors
- [ ] **Task 1.1:** Update `src/components/TokenViewer.tsx`.
  - **Action:** Add `id="section-semantic"` and `id="section-foundation"` to the respective containers.
  - **Action:** Refactor `MasterSection` to accept an `id` prop.
  - **Action:** Standardize `sticky top` to `60px` (or the actual header height).

### Phase 2: Outline Intelligence
- [ ] **Task 2.1:** Refactor `src/components/explorer/ToCOutline.tsx`.
  - **Action:** Implement grouping logic: separate `categories` into `semantic` and `foundation` arrays.
  - **Action:** Update UI to show hierarchical headers (Semantic/Foundation) with file links nested underneath.
- [ ] **Task 2.2:** Implement `IntersectionObserver`.
  - **Action:** Track the two section IDs.
  - **Action:** Update `activeSection` state based on intersection.
  - **Logic:** Highlight the active group in the outline.

### Phase 3: UX & Animations
- [ ] **Task 3.1:** Implement Pulsing Feedback.
  - **Action:** Create a `flashSection(id)` helper.
  - **Action:** Use a temporary background color pulse on the `MasterSection` header.
- [ ] **Task 3.2:** Sticky Sidebar Fix.
  - **Action:** Ensure the parent container of `ToCOutline` has `alignSelf="flex-start"` and `height="fit-content"`.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify "Push" behavior.
  - **Check:** Ensure Foundation header covers Semantic header cleanly.
- [ ] **Task 4.2:** Verify Scroll Sync.
  - **Check:** Ensure outline highlights update correctly as you scroll.
- [ ] **Task 4.3:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My previous fix (Task 039) for sticky scroll used `category-` IDs. I will remove that stale logic in favor of the new consolidated `section-` system.
- **Anchor Point:** `TokenViewer.tsx:300` - Where sections are rendered.
- **Side Effect:** This will simplify the ToC logic significantly as it only needs to track two major nodes instead of N files.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `072-S1-IDEA-outline-observer-navigation.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with navigation enhancements.
- **Commit:** "feat: implement high-performance observer-based outline navigation"

---

**Lock 3 Applied:** Checked for overlapping scroll-to logic. Confirmed that the "consolidated" view is the primary target for this fix.
