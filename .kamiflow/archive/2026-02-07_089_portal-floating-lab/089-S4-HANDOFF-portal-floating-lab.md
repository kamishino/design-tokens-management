# 🌉 HANDOFF: Portal-Based Floating Lab

**ID:** 089
**Type:** HANDOFF
**Slug:** portal-floating-lab
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Restore the fixed positioning of the Floating Lab by moving it into a React Portal.

## 2. Context Package 📦
- **S1-IDEA:** [089-S1-IDEA-portal-floating-lab.md](./089-S1-IDEA-portal-floating-lab.md)
- **S2-SPEC:** [089-S2-SPEC-portal-floating-lab.md](./089-S2-SPEC-portal-floating-lab.md)
- **S3-BUILD:** [089-S3-BUILD-portal-floating-lab.md](./089-S3-BUILD-portal-floating-lab.md)

## 3. Constraints 🔒
- **Z-Index:** Must be higher than `StudioView` header (2000). Set to 3000.
- **Centering:** Must remain centered horizontally.

## 4. The Battle Plan 🔨

### FloatingLab.tsx
1.  Import `Portal`.
2.  Wrap the outer `VStack` in `<Portal>`.
3.  Move the fixed positioning logic (`position="fixed"`, `bottom="8"`, etc.) from the inner `Box` (or if it was missing) to the outer `VStack`.
4.  Ensure `zIndex` is 3000.

## 5. Verification Contract ✅
- [ ] Lab is fixed to viewport bottom.
- [ ] Banner sits correctly on top of Lab.
- [ ] Lab is above everything else (z-index).

---

**Execution starts now.**
