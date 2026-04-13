# 🌉 HANDOFF: UI Simplification & Unified Tuning Controls

**ID:** 092
**Type:** HANDOFF
**Slug:** ui-simplification-unification
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Simplify the application UI by removing redundant header actions and consolidating tuning tools.

## 2. Context Package 📦
- **S1-IDEA:** [092-S1-IDEA-ui-simplification-unification.md](./092-S1-IDEA-ui-simplification-unification.md)
- **S2-SPEC:** [092-S2-SPEC-ui-simplification-unification.md](./092-S2-SPEC-ui-simplification-unification.md)
- **S3-BUILD:** [092-S3-BUILD-ui-simplification-unification.md](./092-S3-BUILD-ui-simplification-unification.md)

## 3. Constraints 🔒
- **State Integrity:** Ensure the `hasOverrides` logic correctly disables the Reset button in the Lab.
- **Consistency:** Use Chakra v3 `colorPalette` where applicable if replacing `colorScheme`.

## 4. The Battle Plan 🔨

### TokenViewer.tsx
1.  Remove the Lab toggle `IconButton`.
2.  Remove the "Reset" button `HStack`.
3.  Remove `onToggleLab` and `showLab` from props.

### StudioView.tsx
1.  Remove the "View Documentation" `Button`.

### FloatingLab.tsx
1.  Add `onReset` and `hasOverrides` to props.
2.  Render a "Reset" button next to "Apply".

### App.tsx
1.  Stop passing Lab props to `TokenViewer`.
2.  Pass reset props to `FloatingLab`.

## 5. Verification Contract ✅
- [ ] Headers are clean.
- [ ] Lab has Reset/Apply actions.
- [ ] Lint & Test pass.

---

**Execution starts now.**
