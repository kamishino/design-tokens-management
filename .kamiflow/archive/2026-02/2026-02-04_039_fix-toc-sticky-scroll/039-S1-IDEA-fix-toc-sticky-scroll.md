# 💡 IDEA: Fix ToC Sticky & Scroll Navigation

**ID:** 039
**Type:** IDEA
**Slug:** fix-toc-sticky-scroll
**Status:** APPROVED
**Chosen Option:** Option A (Targeted Fixes)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/ToCOutline.tsx` (Current scroll logic matches `category-${id.replace('.', '-')}`).
- `src/components/explorer/CategoryAccordion.tsx` (Need to verify ID generation logic).

**Diagnosis:**
1.  **Sticky Fail:** Likely due to the parent container (Flex/Grid) not having `align-items: flex-start` or `start`. If the sidebar column height equals the content height (default stretch), `sticky` has nowhere to move.
2.  **Scroll Fail:** The user provided an example ID: `accordion:_r_b_:trigger:colors.json`. This looks like a generic Chakra/Zag generated ID, NOT the custom ID we thought we were setting (`category-...`).
    - *Correction:* `CategoryAccordion.tsx` *does* set `id={`category-${category.id.replace('.', '-')}`}` on the `AccordionItem`.
    - **However**, if the user sees `accordion:...` in the DOM inspector, it means Chakra might be overriding the ID on the `Trigger`, or the `AccordionItem`'s ID isn't what we think it is.
    - Or, simpler: `document.getElementById` fails because the ID logic is slightly off (e.g. `colors.json` vs `colors-json`).

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Restore the utility of the Table of Contents (ToC) by fixing its sticky behavior and repairing the broken scroll-to-anchor functionality. The sidebar should glide smoothly with the user and act as a reliable teleport to specific file categories.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The sticky issue is a classic CSS Flexbox trap (stretched alignment). The scroll issue is an ID mismatch (targeting an ID that doesn't exist or isn't on the scrollable element).
- **Why Option A?** We need to surgically repair the CSS layout and the ID targeting logic.

## 3. Core Problem 🚩

1.  **Sticky:** Sidebar column height == Main column height -> Sticky fails.
2.  **Scroll:** Target ID mismatch (`category-colors-json` vs actual DOM ID).

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Sticky Fix** | Must Have | Set parent alignment to `start` to allow sticky track. |
| **ID Matching** | Must Have | Ensure `ToC` generates the exact same ID as `CategoryAccordion`. |
| **Scroll Behavior** | Should Have | Use `block: 'start'` with `scroll-margin` for better visibility. |

## 5. Technical Approach 🏗️

1.  **Fix Sticky:**
    - Inspect `src/components/TokenViewer.tsx` (parent of ToC).
    - Ensure the `HStack` or `Grid` wrapping `ToCOutline` has `alignItems="start"`.

2.  **Fix Scroll:**
    - In `CategoryAccordion.tsx`, verify the `id` prop on `AccordionItem`.
    - User reported: `accordion:_r_b_:trigger:colors.json`. This is the TRIGGER id.
    - We need to scroll to the **ITEM** (container), not the trigger.
    - Ensure `AccordionItem` has `id="category-..."`.
    - If Chakra overrides `id` on `AccordionItem`, wrap it in a `div` or `Box` with the custom ID.

## 6. Success Criteria ✅

- [ ] ToC stays pinned when scrolling.
- [ ] Clicking a link smooth-scrolls to the category header.
- [ ] Header is not obscured by the sticky top bar (use `scrollMarginTop`).

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/039-S1-IDEA-fix-toc-sticky-scroll.md`
