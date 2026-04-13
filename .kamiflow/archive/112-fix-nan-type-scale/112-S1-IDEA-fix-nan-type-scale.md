# 💡 IDEA: Fix NaN Type Scale Display

**ID:** 112
**Type:** IDEA
**Slug:** fix-nan-type-scale
**Status:** APPROVED
**Chosen Option:** Option A (The Robust Parser)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified:
- `src/components/playground/FloatingLab.tsx` (Target for fix).
- `src/components/playground/panels/TypeScaleSelector.tsx` (Component showing symptoms).

✅ Functions Verified:
- `Number()` casting in `FloatingLab.tsx` confirmed as root cause via `read_file`.
- `updateOverride` logic confirmed to append `px` unit.

⚠️ Assumptions Made:
- `parseFloat` behaves consistently in the target browser environment (standard JS).

🚫 Hallucination Risks: None.

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Eliminate the "NaNpx" and "NaNrem" errors in the Type Scale Inspector by hardening the data parsing logic. We will ensure that the `baseSize` prop passed to the selector is always a valid number, even if the stored override value contains units like "px".

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The bug is caused by `Number("16px")` returning `NaN`. The overrides store values with units for direct CSS variable injection, but the math engine needs raw numbers.
- **Why Option A?** `parseFloat()` is the standard, robust way to extract a number from a CSS string (e.g., "16px" -> 16). It fixes the root cause with minimal code change and zero data migration.

## 3. Core Problem 🚩

- **Symptom:** Scale Inspector shows `NaNpx` / `NaNrem`.
- **Root Cause:** `FloatingLab.tsx` tries to cast a string with units ("16px") directly to a Number using the `Number()` constructor, which fails.
- **Impact:** Designers cannot see or tune the typography scale.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Robust Parsing** | Must Have | Use `parseFloat` instead of `Number`. |
| **NaN Fallback** | Should Have | Default to 16 if parsing fails entirely. |

## 5. Technical Approach 🏗️

- **File:** `src/components/playground/FloatingLab.tsx`
- **Change:**
    - Locate: `const baseSize = Number(getEffectiveValue(...))`
    - Replace with: `const baseSize = parseFloat(getEffectiveValue(...))`
    - Ensure fallback to 16 if result is NaN.

## 6. Success Criteria ✅

- [ ] `baseSize` correctly resolves to `16` (number) when override is `"16px"`.
- [ ] Type Scale Inspector displays valid pixel and rem values.
- [ ] Fonts do not disappear when interacting with the slider.

## 7. Estimated Timeline ⏳

< 1 Hour

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/112-S1-IDEA-fix-nan-type-scale.md`
