# 💡 IDEA: IDE Menu Visibility & Hover Logic Fix

**ID:** 025
**Type:** IDEA
**Slug:** ide-menu-visibility-fix
**Status:** APPROVED
**Chosen Option:** Option A (Data-Group Trigger)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/CategoryAccordion.tsx`: Found `role="group"` but missing `data-group`.
- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3.
    - **Issue:** `_groupHover` not triggering because the parent lacks the mandatory `data-group` attribute for Chakra v3's internal selectors.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Adding `data-group` will resolve the CSS selector mapping.
    - **Risk:** If `AccordionItemTrigger` (the button) consumes all hover events without letting the parent `HStack` see them, we might need to move the hover listener. However, Chef confirmed the background color changes, so the parent *is* detecting hover.

---

## 1. The Vision 👁️

Restore full control over the **IDE Ghost Actions** by aligning with Chakra UI v3's group-hover architecture. We will fix the "Invisible Menu" bug by explicitly marking the Accordion Header as a hover group using the `data-group` attribute. This ensures that the IDE menu button fades in reliably whenever any part of the category row is hovered, maintaining the "detached" layout Chef requested without sacrificing interaction stability.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Hover is detected (background changes), and the element exists in the DOM (but at 0 opacity). This confirms that the only missing piece is the bridge between the parent's hover state and the child's visibility.
- **Why Option A?** It is the standard, most performant way to implement group hover in Chakra v3. It avoids unnecessary React state renders while providing a smooth, CSS-driven transition.

## 3. Core Problem 🚩

- **Selector Disconnect:** In Chakra v3, `_groupHover` targets `[data-group]:hover &`. The current implementation used `role="group"`, which is not the default trigger for Chakra's group-styling selectors.
- **Static Opacity:** The IDE button is effectively locked at `opacity: 0` because the CSS rule to change it is never activated.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Data-Group Activation** | **Must Have** | Add `data-group` to the `HStack` header. |
| **Opacity Keyframe Fix** | **Must Have** | Ensure `_groupHover` correctly toggles both `opacity` and `visibility`. |
| **Z-Index Layering** | **Must Have** | Confirm the button stays above the trigger for clickability. |

## 5. Technical Approach 🏗️

1.  **Update `CategoryAccordion.tsx`:**
    - Add `data-group` attribute to the `HStack` wrapper.
    - Keep `role="group"` for accessibility.
2.  **Refine CSS Selectors:**
    - Double-check that `visibility` transition doesn't conflict with `opacity`. (Usually, `visibility` is switched instantly while `opacity` fades).
3.  **Verification:** Hover over the row and verify the button appears.

## 6. Success Criteria ✅

- [ ] The "Open in IDE" button appears smoothly when the row is hovered.
- [ ] The button is clickable and opens the menu.
- [ ] No changes to the layout or height of the header when the button appears.

## 7. Estimated Timeline ⏳

15 Minutes (🟢 FAST TRACK candidates)

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/025-S1-IDEA-ide-menu-visibility-fix.md` to create detailed specification.
