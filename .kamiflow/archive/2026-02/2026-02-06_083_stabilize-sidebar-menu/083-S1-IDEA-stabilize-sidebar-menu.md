# 💡 IDEA: Sidebar Action Menu Stabilization

**ID:** 083
**Type:** IDEA
**Slug:** stabilize-sidebar-menu
**Status:** APPROVED
**Chosen Option:** Option A (The UI Portal Standard)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileActionMenu.tsx`: Confirmed direct imports from `@chakra-ui/react`.
- `src/components/ui/menu.tsx`: Confirmed local `MenuContent` includes `Portal`.
- `src/components/explorer/FileTreeNode.tsx`: Identified `overflow="hidden"` on the root `HStack`.

✅ **Functions Verified:**
- `FileActionMenu`: Identified current `strategy="fixed"` as the cause of scroll-drifting.

⚠️ **Assumptions Made:**
- Transitioning to the local `../ui/menu` wrappers will automatically resolve the `FileExplorer` overflow clipping because those components are explicitly portalled.
- Removing `strategy="fixed"` in favor of the default (portalled absolute) will provide a more stable coordinate sync during scroll.

🚫 **Hallucination Risks:** None. This is a standard component alignment refactor.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the Sidebar Action Menu from a jittery, clipped component into a rock-solid interaction tool. By aligning the menu with our project's high-fidelity UI standards, we ensure the "..." menu is never hidden by folder boundaries and stays perfectly anchored to its button, even during active scrolling.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that the menu "drifts" during scroll and is hidden by the `FileExplorer` overflow. This confirms the menu is currently trapped in the row's local coordinate system.
- **Why this option?** Option A uses our established `Portal` pattern. By lifting the menu out of the sidebar's DOM tree and onto the top-level viewport layer, we bypass all overflow clipping and anchoring bugs in one clean refactor.

## 3. Core Problem 🚩

- **Portal Failure:** The menu is rendering inside the sidebar container, which has `overflow: hidden`, causing truncation near the top/bottom.
- **Coordinate Desync:** `strategy="fixed"` without a portal causes the menu to lose track of its parent when the parent moves (scrolls).
- **Inconsistent UX:** Using raw library components instead of local wrappers creates a visual and functional disconnect.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Component Alignment** | Must Have | Switch to `src/components/ui/menu.tsx`. |
| **Portal Integration** | Must Have | Ensure `MenuContent` is portalled. |
| **Anchor Stabilization** | Must Have | Fix position snapping during sidebar scroll. |
| **Overflow Escape** | Must Have | Ensure menu is fully visible at any scroll depth. |

## 5. Technical Approach 🏗️

1. **Refactor `FileActionMenu.tsx`:** 
   - Replace `@chakra-ui/react` menu imports with `../ui/menu`.
   - Remove `strategy="fixed"` from `MenuRoot`.
   - Ensure `MenuContent` uses the default `portalled={true}` logic.
2. **Visual Sync:** Update `MenuRoot` positioning to `placement="bottom-end"` to ensure the menu fans out towards the center of the screen.
3. **Refinement:** Ensure the `IconButton` trigger remains as-is but its parent context is now a stable portalled root.

## 6. Success Criteria ✅

- [ ] The action menu is fully visible when clicked near the top of the sidebar.
- [ ] The menu stays pinned to the "..." button without drifting or snapping.
- [ ] No layout artifacts appear when scrolling with the menu open.

## 7. Estimated Timeline ⏳

15 Minutes (Component refactor).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/083-S1-IDEA-stabilize-sidebar-menu.md` to create detailed specification.
