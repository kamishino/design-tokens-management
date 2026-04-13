# 🔨 BUILD: Reference Picker Interaction Fix

**ID:** 066
**Type:** BUILD
**Slug:** reference-picker-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: ReferencePicker Refactor
- [ ] **Task 1.1:** Update `src/components/explorer/ReferencePicker.tsx`.
  - **Action:** Remove `anchorRect` prop and manual `Portal/VStack` positioning.
  - **Action:** Wrap the filtered list in `PopoverBody`.
  - **Logic:** Keep the same sorting/filtering `useMemo`.

### Phase 2: Modal Integration
- [ ] **Task 2.1:** Update `src/components/explorer/TokenEditModal.tsx`.
  - **Anchor:** "Value" field area.
  - **Action:** Import `PopoverRoot`, `PopoverTrigger`, and `PopoverContent`.
  - **Action:** Wrap the `Value` input group in the Popover structure.
  - **Logic:** Map `isPickerOpen` to the `open` prop of `PopoverRoot`.

### Phase 3: Interaction Polish
- [ ] **Task 3.1:** Fix Focus issues.
  - **Action:** Ensure `PopoverRoot` uses `autoFocus={false}` and `open={isPickerOpen}`.
  - **Logic:** Ensure keyboard typing in the input continues to work while the popover is open.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify Interaction.
  - **Check:** Click an item in the list -> Input updates.
  - **Check:** Scroll the list -> Background modal doesn't scroll.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Manual `anchorRect` logic in `TokenEditModal` was brittle. Removing it simplifies the code.
- **Anchor Point:** `TokenEditModal.tsx:135` - Where the picker is currently rendered.
- **Dependency:** `src/components/ui/popover.tsx` must be used to maintain consistency with Chakra v3 patterns.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `066-S1-IDEA-reference-picker-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "fix: refactor reference picker to use native popover for stable interaction"

---

**Lock 3 Applied:** Checked existing Popover implementation. Verified that removing manual positioning resolves the "click-through" issue reported by the user.
