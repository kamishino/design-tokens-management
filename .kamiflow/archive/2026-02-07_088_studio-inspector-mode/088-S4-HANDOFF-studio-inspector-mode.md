# 🌉 HANDOFF: Studio Inspector Mode (Playground V2)

**ID:** 088
**Type:** HANDOFF
**Slug:** studio-inspector-mode
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Create an interactive "Inspect Mode" where clicking template elements reveals their tokens in the Floating Lab.

## 2. Context Package 📦
- **S1-IDEA:** [088-S1-IDEA-studio-inspector-mode.md](./088-S1-IDEA-studio-inspector-mode.md)
- **S2-SPEC:** [088-S2-SPEC-studio-inspector-mode.md](./088-S2-SPEC-studio-inspector-mode.md)
- **S3-BUILD:** [088-S3-BUILD-studio-inspector-mode.md](./088-S3-BUILD-studio-inspector-mode.md)

## 3. Constraints 🔒
- **Non-Invasive:** Inspect mode should not break the layout of the template.
- **Performance:** Event listeners should be passive or optimized.

## 4. The Battle Plan 🔨

### StudioView.tsx
1.  Add `isInspectMode` state toggle to toolbar.
2.  Implement `handleInspectClick` to traverse up the DOM finding `data-tokens`.
3.  Render `<FloatingLab />` (ensure it's imported) and pass `filteredIds` based on selection.

### LandingPage.tsx
1.  Add `data-tokens` to key elements (Buttons, Headings, Cards).
    - Use real IDs from your JSON (e.g., `color.primary.600` or whatever the *actual* ID is - check `tokens/global` if unsure, or use generic ones for MVP).

### FloatingLab.tsx
1.  Accept `filteredIds` prop.
2.  If set, filter the displayed list.

## 5. Verification Contract ✅
- [ ] Clicking "Inspect" turns cursor to crosshair.
- [ ] Clicking "Hero Button" filters Lab to show its colors/fonts.
- [ ] Editing token in Lab updates button.

---

**Execution starts now.**
