# 💡 IDEA: Token Explorer UI Alignment & Sticky Outline

**ID:** 023
**Type:** IDEA
**Slug:** token-explorer-ui-alignment
**Status:** APPROVED
**Chosen Option:** Option B (Precision Layout)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/docs/TokenTable.tsx`: Needs explicit column widths.
    - `src/components/explorer/ToCOutline.tsx`: Needs `top` offset adjustment.
    - `src/components/TokenViewer.tsx`: The layout shell for both components.

- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3 Tables and Sticky positioning.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Percentage-based widths in tables can sometimes be ignored by browsers if the content is too long.
    - **Mitigation:** Use `Table.ColumnHeader` with fixed and percentage widths combined with `overflow: hidden` on text.

---

## 1. The Vision 👁️

Achieve technical precision in the **Global Primitives Explorer** by aligning visual rhythm across all categories. We will enforce a uniform column grid for all token tables, ensuring that variable names, values, and usage snippets line up vertically across the entire page. Simultaneously, we will fine-tune the **File Outline** to intelligently follow the user's scroll, anchoring it perfectly below the new premium header for effortless navigation.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User noticed that variable-width tables create visual jitter when scrolling. The File Outline needs to account for the new sticky header's height to remain functional.
- **Why this approach?** It treats the Explorer like a professional spec-sheet. Uniform columns allow for faster ocular scanning, while the adjusted sticky offset ensures the navigation widget is always accessible without overlapping the header.

## 3. Core Problem 🚩

- **Visual Jitter:** Tables with varying content lengths cause columns to shift horizontally between categories.
- **Navigation Displacement:** The File Outline's current offset doesn't align with the new glassmorphism header.
- **Scannability Friction:** Non-uniform name/value columns force the eye to adjust positions repeatedly.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Uniform Column Grid** | **Must Have** | Swatch: 60px, Name: 30%, Value: 20%, Usage: Auto. |
| **Sticky Outline Sync** | **Must Have** | Update `top` to `88px` to align with the 72px header. |
| **Text Truncation** | **Must Have** | Ensure long token names don't break the percentage grid. |
| **Header Account** | **Should Have** | Ensure the sticky header doesn't hide the top of an accordion item when jumping via ToC. |

## 5. Technical Approach 🏗️

1.  **Refactor `TokenTable.tsx`:**
    - Apply `w="60px"` to Swatch.
    - Apply `w="30%"` to Name.
    - Apply `w="20%"` to Value.
    - Let the Usage column take the remaining space.
    - Use `truncate` on text elements to keep columns stable.
2.  **Refactor `ToCOutline.tsx`:**
    - Update `top="88px"`.
3.  **Refactor `CategoryAccordion.tsx` (Internal):**
    - Ensure sub-category headers also follow the same horizontal padding/alignment as the table cells.

## 6. Success Criteria ✅

- [ ] All tables in the "Global" tab have perfectly aligned vertical borders/baselines for their columns.
- [ ] The File Outline stays pinned 16px below the header during scroll.
- [ ] Clicking a file in the outline jumps to the section without being partially covered by the sticky header.

## 7. Estimated Timeline ⏳

0.5 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/023-S1-IDEA-token-explorer-ui-alignment.md` to create detailed specification.
