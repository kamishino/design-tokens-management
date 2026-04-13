# 💡 IDEA: UI Streamlining & Sidebar Power-Up

**ID:** 076
**Type:** IDEA
**Slug:** streamline-ui-sidebar
**Status:** APPROVED
**Chosen Option:** Option B + C (Streamlined + Multi-Action Sidebar)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Found sticky headers and settings trigger.
- `src/components/explorer/FileTreeNode.tsx`: Targeted for action menu injection.
- `src/components/docs/TokenTable.tsx`: Found `onJump` and `LuArrowUpRight`.
- `src/components/explorer/ActivityBar.tsx`: Found settings button.

✅ **Functions Verified:**
- `IdeMenuButton`: Ready for refactor into a generic Action Menu.
- `TokenRow`: Handles the "Jump" visual indicator.

⚠️ **Assumptions Made:**
- Removing the Settings UI doesn't mean removing the `useAppSettings` hook, as it's needed to retrieve IDE paths.
- The "Jump" functionality is being disabled visually, but we will leave the `LineagePopover` intact for context.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Cleanse the Design Token Manager of "legacy friction" by removing redundant UI elements and centralizing file actions into a professional IDE-style sidebar. By stripping the "JumpOn" icon and Settings UI, we focus the user's attention on data management, while the new Sidebar Action Menu provides powerful context-aware tools (Open in IDE, Copy Path) exactly where the user expects them—on hover.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You want to prune "out-of-date" features (JumpOn, Settings) and move IDE editing to the FileExplorer. You requested a hover-based icon trigger and a multi-action menu (B+C).
- **Why this option?** This hybrid approach (B+C) maximizes efficiency. It not only removes visual clutter but actually *adds* value by making the File Explorer the central command hub for physical file operations.

## 3. Core Problem 🚩

- **Visual Noise:** The "Jump" icons and Settings buttons take up premium UI real estate but are rarely used.
- **Navigation Fragmentation:** Opening an IDE is currently buried in a "More" menu in the table, rather than at the source (the file tree).
- **Technical Debt:** Unused components like `CategoryAccordion` and `SettingsModal` bloat the bundle.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Pruning: JumpOn** | Must Have | Remove click handlers and icons from `TokenTable`. |
| **Pruning: Settings UI** | Must Have | Remove buttons from ActivityBar and Header. |
| **Sidebar Action Menu** | Must Have | Integrated `IdeMenuButton` in `FileTreeNode`. |
| **Hover Trigger** | Must Have | Reveal "..." button only on row hover. |
| **Multi-Action Support**| Should Have | Add "Copy Path" to the IDE menu. |
| **Code Cleanup** | Should Have | Delete orphaned files (SettingsModal, etc). |

## 5. Technical Approach 🏗️

1. **Table Cleanup:** Modify `TokenRow` in `TokenTable.tsx` to remove the `onJump` call and the `LuArrowUpRight` icon.
2. **Settings Removal:** 
   - Strip `SettingsModal` import and usage from `TokenViewer.tsx`.
   - Remove `settings` button from `ActivityBar.tsx`.
3. **Sidebar Upgrade:**
   - Refactor `IdeMenuButton.tsx` to accept a `path` and additional actions.
   - Update `FileTreeNode.tsx` to include the `IdeMenuButton` inside the `HStack`, set to `opacity: 0` by default and `1` on parent hover.
4. **Filesystem Cleanup:** Delete `src/components/explorer/SettingsModal.tsx` and `src/components/explorer/CategoryAccordion.tsx`.

## 6. Success Criteria ✅

- [ ] "Jump" icon is gone from the token rows.
- [ ] Settings button is gone from the sidebar and header.
- [ ] Hovering a file in the explorer reveals a "..." menu with "Open in IDE" and "Copy Path".
- [ ] Unused component files are removed from the project.

## 7. Estimated Timeline ⏳

0.5 Days (Cleanup + UI Migration).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/076-S1-IDEA-streamline-ui-sidebar.md` to create detailed specification.
