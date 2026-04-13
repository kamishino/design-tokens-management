# 📋 SPEC: Type Scale Inspector (Pro)

**ID:** 102
**Type:** SPEC
**Slug:** type-scale-inspector
**Status:** DRAFT
**Parent IDEA:** [102-S1-IDEA-type-scale-inspector.md](./102-S1-IDEA-type-scale-inspector.md)

---

## 1. Objective 🎯
Redesign the Type Scale selector into a data-rich Inspector panel that visualizes the typography hierarchy and provides calculated dimensions.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Math Engine
- **Base:** 16px (1rem)
- **Ratio (r):** e.g., 1.250
- **Step (s):** -1, 0, 1, 2, 3, 4, 5
- **Formula:** `Size = Base * (r ^ s)`

### 2.2 Table Schema
| Step | Label | PX | REM |
| :--- | :--- | :--- | :--- |
| s | Token Name (e.g. sm, md, xl) | Calculated | Calculated |

## 3. Acceptance Criteria ✅
- [ ] Floating Bar button shows current ratio (3 decimal places).
- [ ] Popover contains a `Select` dropdown at the top.
- [ ] Center section shows a vertical preview of "Aa" in different sizes.
- [ ] Bottom section shows a calculation table.
- [ ] UI remains under 300px width to fit the popover.

## 4. Implementation Strategy 🏗️
- **Phase 1: Component Refactor**: Transform `TypeScaleSelector.tsx` into the Inspector panel.
- **Phase 2: Math Implementation**: Create a `calculateSteps(ratio)` utility.
- **Phase 3: Lab Integration**: Update `FloatingLab.tsx` to handle the popover state.

## 5. Edge Cases 🚩
- **Small Ratios**: Ratios < 1.1 might make steps indistinguishable.
- **Extreme Ratios**: Ratios > 1.6 might overflow the popover height. Use `maxH` and `overflowY`.

---

**Next:** Generate S3-BUILD.
