# 📋 SPEC: Fix NaN Type Scale Display

**ID:** 112
**Type:** SPEC
**Slug:** fix-nan-type-scale
**Status:** DRAFT
**Parent IDEA:** [112-S1-IDEA-fix-nan-type-scale.md](./112-S1-IDEA-fix-nan-type-scale.md)

---

## 1. Objective 🎯
Fix the runtime data parsing error causing "NaNpx" in the Type Scale Inspector by implementing robust unit parsing in `FloatingLab`.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Data Transformation
- **Source:** `getEffectiveValue` returns `string` (e.g., "16" or "16px").
- **Transformation:** `parseFloat(value)`
- **Target:** `baseSize` prop (number).

### 2.2 Component Interface
No changes to `FloatingLabProps` or `TypeScaleSelectorProps`. The fix is internal to the component logic.

## 3. Acceptance Criteria ✅
- [ ] `parseFloat("16px")` must return `16`.
- [ ] `parseFloat("16")` must return `16`.
- [ ] If `parseFloat` returns NaN, default to `16`.
- [ ] Inspector UI must show integers (e.g., "16px") instead of "NaNpx".

## 4. Implementation Strategy 🏗️
- **Step 1:** Modify `src/components/playground/FloatingLab.tsx`.
- **Step 2:** Update the `baseSize` variable definition to use `parseFloat`.

---

**Next:** Generate S3-BUILD.
