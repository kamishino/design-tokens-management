# 🔨 BUILD: High-Fidelity Client Overrides

**ID:** 060
**Type:** BUILD
**Slug:** client-overrides-alignment
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Colors Mirror
- [ ] **Task 1.1:** Create `tokens/clients/brand-a/projects/app-1/colors.json`.
  - **Action:** Stub out `neutral`, `lime`, `olive`, `emerald`, `green`, `amber`, `red`, and `blue` scales.
  - **Action:** Use `$value: ""` for all entries.

### Phase 2: Typography Mirror
- [ ] **Task 2.1:** Create `tokens/clients/brand-a/projects/app-1/typography.json`.
  - **Action:** Stub out `fontFamily`, `fontWeight`, `fontSize`, and `fontLeading`.
  - **Action:** Use `$value: ""` or placeholder numbers.

### Phase 3: Breakpoints Mirror
- [ ] **Task 3.1:** Create `tokens/clients/brand-a/projects/app-1/breakpoints.json`.
  - **Action:** Stub out `breakpoint.xs` through `breakpoint.2xl`.

### Phase 4: Cleanup & Validation
- [ ] **Task 4.1:** Verify visibility.
  - **Check:** Ensure files are visible in the Sidebar Explorer (Task 059 logic).
- [ ] **Task 4.2:** Delete legacy file.
  - **Action:** Remove `tokens/clients/brand-a/projects/app-1/overrides.json`.
- [ ] **Task 4.3:** Build Check.
  - **Action:** Run `npm run build` to ensure no JSON syntax errors.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Style Dictionary merge order is `Global -> Client > Project`. Moving to specific files increases the merge count but follows the same logic.
- **Anchor Point:** `tokens/clients/brand-a/projects/app-1/` directory.
- **Dependency:** The new `fs-scanner.ts` (Task 055) will automatically pick up these new files in the UI.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `060-S1-IDEA-client-overrides-alignment.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "chore: align Brand-A project stubs with global token schema"

---

**Lock 3 Applied:** Checked directory structure. Verified that new files will be automatically discovered by the UI.
