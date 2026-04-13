# 🔨 BUILD: Sticky ToC Restoration

**ID:** 073
**Type:** BUILD
**Slug:** fix-toc-stickiness
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Parent Layout Fix
- [ ] **Task 1.1:** Update `src/components/TokenViewer.tsx`.
  - **Anchor:** `ToCOutline` wrapper `Box` (around line 430).
  - **Action:** Add `alignSelf="stretch"` to the props.
  - **Verification:** Scroll through the list and ensure the sidebar wrapper now spans the full height.

### Phase 2: Component Polish
- [ ] **Task 2.1:** Update `src/components/explorer/ToCOutline.tsx`.
  - **Action:** Verify `maxH` and `overflowY="auto"` settings.
  - **Action:** (Optional) Add a custom scrollbar style to keep the UI clean if the list is long.

### Phase 3: Validation
- [ ] **Task 3.1:** Scrolling Test.
  - **Check:** Scroll to the very bottom (Foundation section).
  - **Expectation:** The Navigation links stay fixed at the top of the viewport.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Task 072 refactored the internal `ToCOutline` logic for `IntersectionObserver`. This layout fix is purely structural and doesn't impact the observer logic.
- **Anchor Point:** `TokenViewer.tsx:433` - The sidebar column wrapper.
- **Side Effect:** This fix will also ensure that any background borders or shadows on the sidebar wrapper extend to the bottom of the content area.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `073-S1-IDEA-fix-toc-stickiness.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active layout improvements.
- **Commit:** "fix: restore ToC stickiness by extending parent flex height"

---

**Lock 3 Applied:** Verified that `TokenViewer` is the correct place to apply the height fix. Confirmed `ToCOutline` already has the necessary internal sticky properties.
