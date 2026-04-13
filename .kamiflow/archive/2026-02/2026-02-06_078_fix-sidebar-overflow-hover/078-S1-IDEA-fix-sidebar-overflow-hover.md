# 💡 IDEA: Sidebar Visibility & Overflow Fix

**ID:** 078
**Type:** IDEA
**Slug:** fix-sidebar-overflow-hover
**Status:** APPROVED
**Chosen Option:** Option A (The Unclipped Overlay)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Identified `overflow="hidden"` on the main container and `opacity={0}` on the action menu.

✅ **Functions Verified:**
- `FileTreeNode`: Confirmed the structure uses `role="group"` and `_groupHover` for visibility.

⚠️ **Assumptions Made:**
- Removing `overflow="hidden"` from the outer `HStack` will not cause horizontal scrollbars in the sidebar if we maintain correct `pr="32px"` on the inner content.
- The `_groupHover` logic is failing because the `overflow` property is creating a rendering context that clips the absolute-positioned menu.

🚫 **Hallucination Risks:** None. Symptom matches classic CSS clipping issues.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Resolve the persistent visibility issues in the File Explorer by removing restrictive layout constraints. By stripping the `overflow: hidden` property and refining the hover state propagation, we ensure the "..." action menu is reliably interactive and visible on every row, providing a professional and responsive sidebar experience that mirrors modern IDE standards.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported two specific problems: `overflow: hidden` blocking content and `_groupHover` failing to trigger opacity. This indicates that the layout is too restrictive for the overlay behavior we want.
- **Why this option?** Option A is the direct solution to the two problems you found. It restores the natural rendering boundary of the sidebar rows, allowing absolute-positioned children to "breathe" while ensuring the CSS group triggers are correctly evaluated by the browser.

## 3. Core Problem 🚩

- **Rendering Clipping:** The absolute-positioned menu button is being swallowed by the parent's `overflow: hidden` constraint.
- **Inert Hover:** Opacity changes are not being applied, likely due to stacking context issues or layout interruptions.
- **Navigation Frustration:** Users can't access essential file actions (IDE, Copy Path) because the trigger button remains invisible.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Overflow Removal** | Must Have | Strip `overflow="hidden"` from `FileTreeNode`. |
| **Hover Propagation** | Must Have | Verify and fix `_groupHover` trigger. |
| **Layout Cleaning** | Must Have | Ensure `pr="32px"` is sufficient to prevent text overlap. |
| **Visual Stability** | Should Have | Use a solid BG on hover to hide text under the button. |

## 5. Technical Approach 🏗️

1. **Refactor `FileTreeNode.tsx`:** 
   - Remove `overflow="hidden"` from the root `HStack`.
   - Ensure the inner `HStack` (content) has `flex={1}` and `overflow="hidden"` to handle filename truncation locally.
   - Adjust the action menu `Box` to use a solid background on hover to prevent text "ghosting."
2. **State Verification:** If `_groupHover` still fails, switch to `data-group` or a local hover state to ensure 100% reliability.

## 6. Success Criteria ✅

- [ ] Hovering a sidebar row instantly reveals the "..." button.
- [ ] Filenames are correctly truncated *before* they reach the button area.
- [ ] No clipping artifacts appear at the edges of the sidebar.

## 7. Estimated Timeline ⏳

15 Minutes (Layout refinement).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/078-S1-IDEA-fix-sidebar-overflow-hover.md` to create detailed specification.
