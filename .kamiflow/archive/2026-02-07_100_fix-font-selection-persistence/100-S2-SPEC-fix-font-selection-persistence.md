# 📋 SPEC: Strict Font Selection Logic

**ID:** 100
**Type:** SPEC
**Slug:** fix-font-selection-persistence
**Status:** DRAFT
**Parent IDEA:** [100-S1-IDEA-fix-font-selection-persistence.md](./100-S1-IDEA-fix-font-selection-persistence.md)

---

## 1. Objective 🎯
Fix the logic error in `FontExplorer.tsx` where multiple fonts are incorrectly identified as "Selected" due to CSS stack inclusion.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Parsing Logic
- **Input:** `"Montserrat", "Inter", sans-serif`
- **Logic:** `split(',')[0]` -> `"Montserrat"` -> `replace(/['"]/g, '')` -> `Montserrat`
- **Output:** `Montserrat`

## 3. Acceptance Criteria ✅
- [ ] Visual selection matches the actual primary font applied to the role.
- [ ] No more than 1 checkmark per tab.

---

**Next:** Generate S3-BUILD.
