# 💡 IDEA: Fix Viewer Display & Consolidated Tables

**ID:** 052
**Type:** IDEA
**Slug:** fix-viewer-display-consolidated-tables
**Status:** APPROVED
**Chosen Option:** Option B (Consolidated Master Tables)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/docs/TokenTable.tsx`: Uses `token.value` for swatch (Error source). Tooltip uses `Portal` but may lack proper height/overflow management.
- `src/components/TokenViewer.tsx`: Partitions categories but renders them via nested accordions.
- `src/utils/token-graph.ts`: `resolvedValue` is available but potentially not reactive enough.

✅ **Functions Verified:**
- `enrichTokensWithLineage`: Correctly computes `resolvedValue`.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Perfect the Token Viewer by fixing critical visual bugs and simplifying the layout. We will consolidate the multiple small tables into two master tables: one for **Semantic & Overrides** and one for **Primitive Foundation**. We will also fix the "blind swatches" by using resolved values and repair the "broken tooltips" by ensuring absolute positioning without scroll interference.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** 
    1. Swatches fail because they try to render HEX from reference strings. 
    2. Tooltips are clipping/scrolling due to tight container bounds. 
    3. The UI feels fragmented with too many small tables inside nested accordions.
- **Why this option?** Consolidating into two master tables (Option 1: 2 Instances) significantly reduces UI "noise" and makes comparing tokens much easier. Using `resolvedValue` for swatches is the only way to support alias visualization correctly.

## 3. Core Problem 🚩

- **Invisible Colors:** Alias swatches are empty because they point to `{ref}` instead of a color.
- **Tooltip Jitter:** Tooltips are causing scrollbars or appearing clipped, breaking the "Pro" feel.
- **Table Fragmentation:** Users see a different table for every single JSON file, making it hard to see the big picture.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Resolved Swatches** | Must Have | Use `resolvedValue` for Swatch background if type is color |
| **Consolidated Tables** | Must Have | Render 1 single table per Master Section (Semantic vs Base) |
| **Absolute Tooltip Fix** | Must Have | Fix CSS to prevent tooltip scrollbars and row expansion |
| **Clean Master Sections** | Must Have | Remove file-level accordions to show the flat consolidated list |
| **Source File Column** | Should Have | Add a small column/badge to indicate which file a token belongs to |

## 5. Technical Approach 🏗️

- **Data Flattening:** In `TokenViewer.tsx`, flatten the `tokens` array from all categories in each master group before passing to `TokenTable`.
- **Swatch Logic:** Update `TokenTable.tsx` to check `token.resolvedValue` for the `bg` property.
- **Tooltip CSS:** Inspect and fix `Tooltip.Content` styles (overflow, max-h, z-index) and ensure `Portal` is correctly configured.
- **Layout Refactor:** Replace `CategoryAccordion` inside `MasterSection` with a direct call to `TokenTable`.

## 6. Success Criteria ✅

- [ ] Alias tokens (e.g. `brand.primary`) show their actual resolved color in the swatch.
- [ ] Tooltips appear smoothly without scrollbars or row height changes.
- [ ] All Semantic tokens appear in one single, continuous table.
- [ ] All Foundation tokens appear in one single, continuous table below.

## 7. Estimated Timeline ⏳

- 1 Day.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/052-S1-IDEA-fix-viewer-display-consolidated-tables.md` to define the flattening and swatch logic.
