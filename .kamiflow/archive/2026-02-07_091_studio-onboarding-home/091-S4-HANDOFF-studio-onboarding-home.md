#  Bridge (Handoff) Protocol: Studio Onboarding

**ID:** 091
**Type:** HANDOFF
**Slug:** studio-onboarding-home
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Implement project selection and user guidance within the Design Studio.

## 2. Context Package 📦
- **S1-IDEA:** [091-S1-IDEA-studio-onboarding-home.md](./091-S1-IDEA-studio-onboarding-home.md)
- **S2-SPEC:** [091-S2-SPEC-studio-onboarding-home.md](./091-S2-SPEC-studio-onboarding-home.md)
- **S3-BUILD:** [091-S3-BUILD-studio-onboarding-home.md](./091-S3-BUILD-studio-onboarding-home.md)

## 3. Constraints 🔒
- Use `localStorage` for "Recent Projects".
- Keep UI consistent with existing Chakra v3 styles.

## 4. The Battle Plan 🔨

### App.tsx
1.  Manage `recentProjects` (last 3 keys).
2.  Pass project selection handlers to `StudioView`.
3.  Ensure Lab shows even if `selectedProject` is empty (for the Home state).

### StudioView.tsx
1.  Add project dropdown to toolbar.
2.  Add instruction banner for Inspect Mode.

### FloatingLab.tsx
1.  Implement `StudioHome` view for when `projectId` is missing.
2.  List clickable recent projects.

## 5. Verification Contract ✅
- [ ] Select project in Studio -> Lab updates.
- [ ] Inspect Mode -> Instructions visible.
- [ ] No project -> Lab shows "Recent Projects" home screen.

---

**Execution starts now.**
