# 🔨 BUILD: Reference Picker Metadata Overhaul

**ID:** 071
**Type:** BUILD
**Slug:** reference-picker-metadata
**Status:** READY

---

## 1. Task List 📋

### Phase 1: UI Implementation
- [ ] **Task 1.1:** Update `src/components/explorer/ReferencePicker.tsx`.
  - **Action:** Refactor the secondary `Text` block within the `filtered.map` loop.
  - **Action:** Implement an `HStack` containing the Filename, Bullet Separator, and Terminal Value.
  - **Styling:** Apply monospace font to the value and maintain muted colors (`gray.400`).

### Phase 2: Refinement & Edge Cases
- [ ] **Task 2.1:** Handle Object Values.
  - **Action:** Add a check to `JSON.stringify` values if they are objects (e.g. Shadow/Border tokens).
- [ ] **Task 2.2:** Layout Adjustment.
  - **Action:** Ensure `lineClamp={1}` is applied to the metadata block to prevent row height jumps.

### Phase 3: Validation
- [ ] **Task 3.1:** Functional Check.
  - **Check:** Search for a color token and verify the hex code is visible in the dropdown.
  - **Check:** Search for a spacing token and verify the px/rem value is visible.
- [ ] **Task 3.2:** Build Verification.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `ReferencePicker` is used by `TokenEditModal`. Changes here are localized and won't break the modal integration.
- **Anchor Point:** `ReferencePicker.tsx:100` - Where the secondary info was previously rendered.
- **Side Effect:** This will make the dropdown items slightly taller, which is handled by the `maxH="300px"` and `overflowY="auto"` on the container.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `071-S1-IDEA-reference-picker-metadata.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active UI enhancements.
- **Commit:** "feat: display resolved values in reference picker dropdown"

---

**Lock 3 Applied:** Checked the available vertical space in the picker. Verified that `resolvedValue` is consistently populated in the global token library.
