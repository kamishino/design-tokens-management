# 🌉 HANDOFF: Unified Studio Lab Architecture

**ID:** 090
**Type:** HANDOFF
**Slug:** unify-studio-lab
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Unify the Floating Lab instance into `App.tsx`, fix the data-sync issue in Studio mode, and implement RAM-only persistence.

## 2. Context Package 📦
- **S1-IDEA:** [090-S1-IDEA-unify-studio-lab.md](./090-S1-IDEA-unify-studio-lab.md)
- **S2-SPEC:** [090-S2-SPEC-unify-studio-lab.md](./090-S2-SPEC-unify-studio-lab.md)
- **S3-BUILD:** [090-S3-BUILD-unify-studio-lab.md](./090-S3-BUILD-unify-studio-lab.md)

## 3. Constraints 🔒
- **Visibility:** Lab MUST NOT be visible in Explorer mode (user explicitly requested).
- **Persistence:** NO API calls for saving tokens in this task.

## 4. The Battle Plan 🔨

### App.tsx
1.  Manage `inspectedTokens` state.
2.  Set `isLabActuallyVisible` to `viewMode === 'studio'`.
3.  Pass state to global `FloatingLab`.

### StudioView.tsx
1.  Remove local Lab render.
2.  Send `onInspectChange` signals back to App.

### FloatingLab.tsx
1.  Refactor `handleApply` to just show a toast.

## 5. Verification Contract ✅
- [ ] No duplicate lab in Studio.
- [ ] Click element -> Lab shows values.
- [ ] Click Apply -> Toast "Session Applied" appears.
- [ ] Lab invisible in Explorer.

---

**Execution starts now.**
