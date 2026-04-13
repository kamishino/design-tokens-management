# 💡 IDEA: Reference Picker Interaction Fix

**ID:** 066
**Type:** IDEA
**Slug:** reference-picker-fix
**Status:** APPROVED
**Chosen Option:** Option A (The Native Popover)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/ReferencePicker.tsx`: Uses manual `Portal` + `fixed` positioning.
- `src/components/explorer/TokenEditModal.tsx`: Renders the picker inside a `Dialog` (Modal).
- `src/components/ui/popover.tsx`: Verified existence of Chakra v3 Popover wrappers.

✅ **Functions Verified:**
- `ReferencePicker`: The `onClick` handler is currently inert due to focus/interaction clipping.

⚠️ **Assumptions Made:**
- Transitioning to `PopoverRoot` and `PopoverContent` will automatically handle the focus-trap and pointer-events synchronization within the Modal.
- The `Value` input in `TokenEditModal` will serve as the `PopoverTrigger`.

🚫 **Hallucination Risks:** None. This is a standard UI pattern implementation.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Restore full usability to the Reference Picker by integrating it into Chakra UI's native Popover system. This ensures that the dropdown is not only visually present but also interactive—allowing users to scroll through the Global Base token library and select tokens with accurate click-through detection, even when working within the focus-trapped environment of the Token Edit Modal.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that the dropdown is visible but "untouchable" and clicks pass through to the Description area. This is a classic focus-trap/z-index conflict caused by manual Portals.
- **Why this option?** Option A (Native Popover) is the most robust fix. It leverages the UI kit's built-in logic for nested interactive overlays, ensuring that focus, scrolling, and click events are handled according to accessible overlay standards.

## 3. Core Problem 🚩

- **Interaction Blocking:** The manual Portal content is rendered outside the Modal's interactive context, making it inert.
- **Click-Through Errors:** Clicks intended for the picker are falling onto the form fields behind it.
- **Visual Stagnation:** The list cannot be scrolled because it doesn't have focus priority.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Popover Integration** | Must Have | Wrap `ReferencePicker` in `PopoverRoot/Content`. |
| **Focus Restoration** | Must Have | Ensure the picker is keyboard and mouse accessible. |
| **Input Anchor** | Must Have | Use the "Value" input as the Popover anchor. |
| **Scroll Stability** | Must Have | Enable smooth scrolling within the dropdown list. |

## 5. Technical Approach 🏗️

1. **Component Refactor:** Update `ReferencePicker.tsx` to remove manual `Portal/VStack` positioning and replace it with `PopoverContent` and `PopoverBody`.
2. **Modal Integration:** In `TokenEditModal.tsx`, wrap the "Value" input group in a `PopoverRoot`.
3. **Trigger Logic:** Bind the `isPickerOpen` state to the `PopoverRoot`'s `open` prop.
4. **Coordinate Cleanup:** Remove the manual `anchorRect` calculation as the Popover component handles positioning natively.

## 6. Success Criteria ✅

- [ ] Clicking a token in the Reference Picker updates the "Value" field correctly.
- [ ] The Reference Picker is scrollable via mouse and keyboard.
- [ ] Clicks on the picker do not accidentally trigger the Description textarea or other background fields.

## 7. Estimated Timeline ⏳

0.5 Days (UI Logic Fix).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/066-S1-IDEA-reference-picker-fix.md` to create detailed specification.
