# 💡 IDEA: UI Refinement - Floating Overlays & Component Standardization

**ID:** 027
**Type:** IDEA
**Slug:** ui-refinement-floating-overlays
**Status:** APPROVED
**Chosen Option:** Option B (Robust Overlays)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/IdeMenuButton.tsx` (Menu shift issue).
    - `src/components/TokenViewer.tsx` (Select positioning).
    - `src/components/studio/StudioView.tsx` (Select positioning).
    - `src/components/playground/panels/TypeScaleSelector.tsx` (Select positioning).
    - `src/components/explorer/SettingsModal.tsx` (Select positioning).
    - `src/components/docs/DocsPortal.tsx` (Select positioning).

- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3.
    - **Overlays:** Using `Portal` and `fixed` strategy for all popovers and menus.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Absolute positioning/fixed strategy might conflict with some viewport containers if not handled carefully with `zIndex`.
    - **Mitigation:** Standardize `zIndex` values for all overlays.

---

## 1. The Vision 👁️

Achieve a high-fidelity "Studio" experience by ensuring all overlays and interactive components adhere to professional design standards. We will fix the "shifting trigger" bug in the IDE menu and standardize all select components to use a strictly floating strategy (portalled and fixed). This ensures that no interactive element—whether a dropdown, menu, or modal—causes jarring layout shifts or affects the dimensions of its parent container.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified that `MenuTrigger` shifts when clicked and that native browser elements or inconsistent positioning disrupt the visual harmony. The need for "Truly Floating" overlays is critical for the dense "Global Primitives" UI.
- **Why this approach?** Standardizing on Chakra's component set with a `fixed` positioning strategy ensures consistent behavior, better accessibility, and superior visual polish across the entire application.

## 3. Core Problem 🚩

- **Layout Jitter:** Menus and Selects inside containers (especially Accordions) can cause unexpected scroll or height changes if not strictly portalled and fixed.
- **Trigger Instability:** The IDE menu trigger shifts due to CSS properties (like negative margins) or Chakra's state-driven styling during the "open" state.
- **Inconsistent Overlays:** Some selects are missing the floating strategy, leading to inconsistent UX.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Stable IDE Menu** | **Must Have** | Stabilize `MenuTrigger` and force `fixed` strategy for content. |
| **Fixed Strategy Selects** | **Must Have** | Update all `SelectRoot` instances to use `strategy: "fixed"`. |
| **Standardized Elements** | **Must Have** | Final audit to replace any remaining native selects or inputs. |
| **Portal Consistency** | **Must Have** | Ensure every overlay content is wrapped in a `Portal`. |

## 5. Technical Approach 🏗️

1.  **IdeMenuButton Refactor:**
    - Stabilize the `HStack` container with a fixed width or flex properties that don't shift.
    - Remove `ml="-1px"` from the trigger.
    - Ensure `MenuRoot` uses `positioning={{ placement: "bottom-end", strategy: "fixed" }}`.
2.  **Global Select Update:**
    - Update `TokenViewer.tsx`, `StudioView.tsx`, `TypeScaleSelector.tsx`, `SettingsModal.tsx`, and `DocsPortal.tsx`.
    - Add `positioning={{ strategy: "fixed" }}` to every `SelectRoot`.
3.  **Verification:** Ensure no layout shifts occur when opening the new components.

## 6. Success Criteria ✅

- [ ] IDE Menu opens without moving the trigger button horizontally or vertically.
- [ ] All dropdowns across the app use the floating Chakra Select style.
- [ ] No native browser elements remain in the primary UI paths.
- [ ] Production build succeeds with 0 errors.

## 7. Estimated Timeline ⏳

0.5 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/027-S1-IDEA-ui-refinement-floating-overlays.md` to create detailed specification.
