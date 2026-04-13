# 💡 IDEA: Sticky ToC Restoration

**ID:** 073
**Type:** IDEA
**Slug:** fix-toc-stickiness
**Status:** APPROVED
**Chosen Option:** Option A (The Stretch Fix)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Found the layout wrapper for `ToCOutline`.
- `src/components/explorer/ToCOutline.tsx`: Verified `position="sticky"` is applied to the inner Box.

✅ **Functions Verified:**
- `TokenViewer`: The `HStack` wrapping the content column and the ToC column has `align="flex-start"`, which clips the sticky track.

⚠️ **Assumptions Made:**
- Setting `alignSelf="stretch"` on the ToC column in `TokenViewer.tsx` will provide the necessary height for the internal sticky element to function.

🚫 **Hallucination Risks:** None. This is a standard CSS layout fix.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Ensure the Table of Contents (ToC) remains a persistent companion during the design exploration process. By fixing the parent container's layout constraints, we restore the intended "sticky" behavior, allowing the navigation sidebar to follow the user as they scroll through hundreds of design tokens, while maintaining its own independent scroll capability for exceptionally long file lists.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that the ToC moves up and disappears when scrolling. This is because its parent container is only as tall as the ToC itself, leaving no room for the "sticky" slide.
- **Why this option?** Option A is the cleanest implementation. It keeps the sticky logic inside the `ToCOutline` component where it belongs, but fixes the "invisible wall" in the parent layout that was blocking it.

## 3. Core Problem 🚩

- **Broken Stickiness:** The ToC sidebar scrolls out of view because its container doesn't span the full height of the table area.
- **Lost Navigation:** Users have to scroll all the way back to the top to switch files or sections.
- **Flexbox Conflict:** Standard `align="flex-start"` on a parent `HStack` limits child heights to their content, which is the natural enemy of `position: sticky`.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Sticky Parent Fix** | Must Have | Force ToC column to stretch to full height. |
| **Viewport Anchoring** | Must Have | Ensure ToC follows the viewport, not the document. |
| **Independent Scroll** | Must Have | Allow the ToC to scroll if links exceed screen height. |

## 5. Technical Approach 🏗️

1. **Viewer Layout Update:** In `TokenViewer.tsx`, find the `Box` wrapping `<ToCOutline />`.
2. **Apply Stretch:** Set `alignSelf="stretch"` on that `Box` so it matches the height of the token table column.
3. **Internal Refinement:** Ensure `ToCOutline.tsx` uses `maxH="calc(100vh - offset)"` to keep its own scrollbar within bounds.

## 6. Success Criteria ✅

- [ ] ToCOutline remains visible at the top of the viewport when scrolling to the bottom of the page.
- [ ] If the list of files is longer than the screen height, the sidebar shows its own scrollbar.
- [ ] No layout shifts occur when switching sections.

## 7. Estimated Timeline ⏳

15 Minutes (Layout CSS Fix).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/073-S1-IDEA-fix-toc-stickiness.md` to create detailed specification.
