# 💡 IDEA: Sidebar Visibility: Native Group Fix

**ID:** 080
**Type:** IDEA
**Slug:** native-group-hover-fix
**Status:** APPROVED
**Chosen Option:** Option A (The Native Group Prop)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Identified `role="group"` on the parent `HStack` and `_groupHover` on the child `Box`.

✅ **Functions Verified:**
- `FileTreeNode`: Confirmed the hover state isn't propagating to the action menu, causing the `visibility: hidden` property to remain stuck.

⚠️ **Assumptions Made:**
- In Chakra UI v3, the `group` boolean prop is required to enable the `.chakra-group` selector necessary for `_groupHover` to function correctly.
- Removing `visibility: "hidden"` and using `pointer-events: "none"` is a safer fallback if the CSS paint tree is being stubborn.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Finalize the File Explorer's interaction model by moving from generic accessibility roles to framework-native interaction props. By using Chakra's `group` prop, we ensure that the hover state reliably propagates to the action menu, restoring both visibility and clickability to the "..." button across all file and folder nodes.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You confirmed the button is no longer clickable or visible. This means the `_groupHover` trigger is currently dead. `role="group"` is great for screen readers but often isn't the primary CSS hook for framework selectors.
- **Why this option?** Option A is the cleanest and most standard fix for Chakra UI. It uses the intended prop (`group`) to wire up the hover-group logic, which is much more robust than relying on generic roles.

## 3. Core Problem 🚩

- **Selector Mismatch:** The browser isn't identifying the parent as a "group" for the `_groupHover` pseudo-selector.
- **Interaction Lock:** Because the hover state isn't firing, the `visibility: hidden` and `opacity: 0` values are never updated, rendering the menu completely unusable.
- **Inconsistent Prop Usage:** Mixing generic attributes (`role`) with specialized selectors (`_groupHover`) creates brittle UI.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Native Group Trigger** | Must Have | Use `group` prop on the parent `HStack`. |
| **Refined Visibility** | Must Have | Swap `visibility` for `pointerEvents` for smoother flow. |
| **Solid Masking** | Must Have | Keep the background masking logic on hover. |
| **Row Alignment** | Should Have | Ensure the absolute container spans the full row height. |

## 5. Technical Approach 🏗️

1. **Update `FileTreeNode.tsx`:**
   - Change `<HStack role="group" ...>` to `<HStack group ...>`.
   - Update the action menu `Box` to use `opacity={0}` and `pointerEvents="none"` as the idle state.
   - Update `_groupHover` to set `opacity: 1`, `pointerEvents: "auto"`, and the solid background.
2. **Repaint Verification:** Removing `visibility` in favor of `opacity` + `pointerEvents` prevents "flicker" and ensures the element is always in the layout tree but non-interactive until hovered.

## 6. Success Criteria ✅

- [ ] Hovering any row instantly reveals the "..." button.
- [ ] The button is 100% clickable and opens the menu.
- [ ] Long filenames are correctly masked by the button's background on hover.

## 7. Estimated Timeline ⏳

15 Minutes (Prop update).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/080-S1-IDEA-native-group-hover-fix.md` to create detailed specification.
