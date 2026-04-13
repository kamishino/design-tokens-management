# 📋 SPEC: Restore Missing App Imports

**ID:** 097
**Type:** SPEC
**Slug:** fix-missing-imports
**Status:** DRAFT
**Parent IDEA:** [097-S1-IDEA-fix-missing-imports.md](./097-S1-IDEA-fix-missing-imports.md)

---

## 1. Objective 🎯
Re-import all components and hooks used in `App.tsx` to resolve the runtime crash.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Missing Imports List
- `{ StudioView }` from `./components/studio/StudioView`
- `{ DocsPortal }` from `./components/docs/DocsPortal`
- `{ useTokenLoader }` from `./hooks/useTokenLoader`
- `{ usePersistentPlayground }` from `./hooks/usePersistentPlayground`
- `{ FloatingLab }` from `./components/playground/FloatingLab`
- `{ useGlobalTokens }` from `./hooks/useGlobalTokens`

## 3. Acceptance Criteria ✅
- [ ] `App.tsx` contains all required imports.
- [ ] No mixed imports (Types vs Values).

---

**Next:** Generate S3-BUILD.
