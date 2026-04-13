# 💡 IDEA: Native Group Restoration

**ID:** 081
**Type:** IDEA
**Slug:** restore-native-group-hover
**Status:** APPROVED
**Chosen Option:** Option A (The Native Re-Attempt)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Identified the `className="chakra-group"` workaround.

✅ **Functions Verified:**
- `FileTreeNode`: Confirmed `_groupHover` is used but currently fails to reveal the menu.

⚠️ **Assumptions Made:**
- Re-introducing the `group` prop (casted to `any`) will correctly attach the framework's internal CSS selectors needed for `_groupHover`.
- The previous TypeScript error was the only blocker for using the standard approach.

🚫 **Hallucination Risks:** None. Following official Chakra UI v3 documentation.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Bring the sidebar interactions into 100% compliance with Chakra UI v3 standards. By abandoning the `className` workaround and restoring the native `group` prop, we ensure that the hover-reveal behavior for file and folder actions is robust, stable, and flicker-free, providing the professional explorer experience expected of a high-fidelity design tool.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You noted that the `className` workaround failed to show the menu. You checked the official docs and confirmed that `group` is the intended prop for this behavior.
- **Why this option?** Option A follows the path of least resistance by aligning with the library's architecture. It solves the interaction problem at the framework level while preserving the type-safety of the rest of the project.

## 3. Core Problem 🚩

- **Broken Interaction:** `_groupHover` doesn't trigger when using standard CSS classes in some Chakra v3 environments.
- **Visual Failure:** The action menu remains hidden even when its parent row is hovered.
- **Compiler Conflict:** The `group` prop causes a TypeScript error despite being necessary for runtime logic.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Native Group Prop** | Must Have | Use `group` on the root `HStack`. |
| **Type Bypass** | Must Have | Use `group={true as any}` to fix the build. |
| **Opacity Transition** | Must Have | Maintain the 0 -> 1 fade on hover. |
| **Pointer State** | Must Have | Ensure `pointerEvents` syncs with hover. |

## 5. Technical Approach 🏗️

1. **Update `FileTreeNode.tsx`:**
   - Remove `className="chakra-group"`.
   - Add `group={true as any}` to the parent `HStack`.
2. **Repaint Verification:** If the button still doesn't show, I will add a `bg="red.500"` test to verify the paint area.
3. **Refinement:** Ensure `FileActionMenu` receives the correct path and name props.

## 6. Success Criteria ✅

- [ ] Hovering a row reveals the "..." button.
- [ ] The button is clickable and opens the menu.
- [ ] No TypeScript or Build errors are present.

## 7. Estimated Timeline ⏳

15 Minutes (Prop refactor).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/081-S1-IDEA-restore-native-group-hover.md` to create detailed specification.
