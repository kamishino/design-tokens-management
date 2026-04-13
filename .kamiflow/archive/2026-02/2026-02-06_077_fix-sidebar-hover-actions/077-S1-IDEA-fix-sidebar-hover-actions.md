# 💡 IDEA: Sidebar Hover Fix & Folder Actions

**ID:** 077
**Type:** IDEA
**Slug:** fix-sidebar-hover-actions
**Status:** APPROVED
**Chosen Option:** Option A (The Ghost Overlay)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Confirmed current `HStack` layout using `justify="space-between"`.
- `src/components/explorer/FileActionMenu.tsx`: Ready for reuse across Files and Folders.

✅ **Functions Verified:**
- `FileTreeNode`: Identified that `lineClamp={1}` on the text is working, but the parent `HStack` may be clipping the action menu if the width is narrow.

⚠️ **Assumptions Made:**
- We will use absolute positioning (`position="absolute", right="2"`) for the action menu button.
- A background color matching the hover state (`gray.50` or `blue.100`) will be applied to the button to create the "overlay" effect.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Bring high-fidelity interaction to the File Explorer by ensuring file and folder actions are always accessible and visually stable. By adopting an absolute overlay pattern, we ensure that the "..." action menu reliably appears on the right edge of every row on hover—mimicking professional IDE behavior—while supporting technical utilities for both individual JSON files and hierarchical folders.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that the hover status is still not showing. This is often caused by flexbox items being pushed out of the viewport in narrow containers. You requested an overlay style and support for folders.
- **Why this option?** Option A (Absolute Overlay) is the industry standard for sidebars. It ensures the button is never "crushed" by long filenames and provides a consistent interaction point that users expect from tools like VS Code.

## 3. Core Problem 🚩

- **Action Clipping:** The "..." button is frequently pushed off-screen by long filenames.
- **Inconsistent Support:** Folders currently lack technical utilities (Copy Path), forcing users to navigate into folders just to get context.
- **Visual Jitter:** Flex-based pushing can cause filenames to "jump" or truncate suddenly when the button appears.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Absolute Pinning** | Must Have | Fix position to the right edge of the row. |
| **Hover Visibility** | Must Have | Use `opacity` + `_groupHover` for reveal. |
| **Folder Actions** | Must Have | Enable the menu for folder nodes. |
| **Hover Background** | Must Have | Match the button BG to the row's hover state. |
| **Click Isolation** | Must Have | Ensure clicking "..." doesn't select the node. |

## 5. Technical Approach 🏗️

1. **Refactor `FileTreeNode.tsx`:** 
   - Change the outer `HStack` to `position="relative"`.
   - Wrap the `FileActionMenu` in a `Box` with `position="absolute", right="2", zIndex="10"`.
2. **Logic Expansion:** Remove the `!isFolder` conditional around the action menu to enable it for all nodes.
3. **Interactive Polish:** 
   - Add a subtle background to the menu button container during hover to hide the text underneath.
   - Use `e.stopPropagation()` (existing) to protect selection logic.

## 6. Success Criteria ✅

- [ ] Hovering any file or folder in the sidebar reveals the "..." button.
- [ ] The button is perfectly aligned to the right edge, regardless of filename length.
- [ ] Clicking the button opens the action menu for both files and folders.

## 7. Estimated Timeline ⏳

0.5 Days (CSS layout refactor).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/077-S1-IDEA-fix-sidebar-hover-actions.md` to create detailed specification.
