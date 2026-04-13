# 📋 SPEC: Fix Missing Icon Export in Font Explorer

**ID:** 098
**Type:** SPEC
**Slug:** fix-missing-icon-export
**Status:** DRAFT
**Parent IDEA:** [098-S1-IDEA-fix-missing-icon-export.md](./098-S1-IDEA-fix-missing-icon-export.md)

---

## 1. Objective 🎯
Resolve the `SyntaxError` in `FontExplorer.tsx` and implement a reliable selection indicator.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Replacement Mapping
- **Old:** `LuCheckCircle` (Invalid export)
- **New:** `LuCheck` (Verified export) + `<Circle />` (UI primitive)

## 3. Acceptance Criteria ✅
- [ ] `FontExplorer.tsx` imports `LuCheck`.
- [ ] `FontCard` renders selection circle correctly.
- [ ] No console errors.

---

**Next:** Generate S3-BUILD.
