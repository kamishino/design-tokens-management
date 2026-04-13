# 💡 IDEA: Sidebar Visibility: Z-Index & Opacity Force

**ID:** 079
**Type:** IDEA
**Slug:** force-sidebar-action-visibility
**Status:** APPROVED
**Chosen Option:** Option A (The Stacking Context Force)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Identified the absolute-positioned `Box` with `opacity={0}` and `zIndex={5}`.
- `src/components/explorer/FileActionMenu.tsx`: Verified the `IconButton` trigger.

✅ **Functions Verified:**
- `FileTreeNode`: Confirmed clickable state is active (stopPropagation/hand cursor verified by user).

⚠️ **Assumptions Made:**
- Boosting the `zIndex` to 100 will place the action menu above all sibling content in the sidebar.
- Switching to `visibility: visible` alongside `opacity: 1` will resolve the "invisible but clickable" rendering bug in Chrome by forcing a repaint.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Finalize the File Explorer's interaction model by ensuring that file and folder actions are not just functional, but visibly accessible. By increasing the stacking priority (z-index) and applying a more aggressive visibility state on hover, we eliminate the "ghost" element behavior, providing a high-fidelity interface where tools appear instantly and clearly when needed.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You confirmed the button is clickable and shows a tooltip ("File Action") but is invisible. This confirms the element is in the DOM and active, but not being painted or is being layered underneath.
- **Why this option?** Option A directly applies your suggestion to increase z-index and uses the robust `visibility` CSS property to ensure the browser prioritizes the rendering of the action button on hover.

## 3. Core Problem 🚩

- **Rendering Suppression:** The action button is receiving pointer events but failing to paint its pixels, likely due to a combination of opacity 0 and parent layout constraints.
- **Stacking Ambiguity:** Sibling elements or parent backgrounds might be overlapping the action area.
- **Visual Disconnect:** Users feel the "hit area" but see nothing, leading to a broken "pro-tool" feel.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Z-Index Boost** | Must Have | Set to `zIndex={100}` for maximum priority. |
| **Visibility Toggle** | Must Have | Use `visibility` prop alongside `opacity`. |
| **Opaque Masking** | Must Have | Force a solid background on hover to hide text. |
| **High-Contrast Icon** | Should Have | Ensure the icon color is explicit (`gray.700`). |

## 5. Technical Approach 🏗️

1. **Refactor `FileTreeNode.tsx`:** 
   - Update the action menu `Box`.
   - Add `zIndex={100}`.
   - Update `_groupHover` to include `visibility: "visible"` and a solid background color.
   - Set initial state to `visibility: "hidden"`.
2. **Refinement:** Ensure the background color on hover is opaque (`gray.50` or `blue.100`) to act as a clean mask for truncated text.

## 6. Success Criteria ✅

- [ ] The "..." action button is clearly visible when hovering a file or folder.
- [ ] The button remains clickable and opens the correct menu.
- [ ] Long filenames are visibly masked by the button's background on hover.

## 7. Estimated Timeline ⏳

15 Minutes (CSS logic fix).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/079-S1-IDEA-force-sidebar-action-visibility.md` to create detailed specification.
