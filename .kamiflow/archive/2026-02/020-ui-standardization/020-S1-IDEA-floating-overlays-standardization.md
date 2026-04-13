# 💡 IDEA: Floating Overlays & Component Standardization

**ID:** 020
**Type:** IDEA
**Slug:** floating-overlays-standardization
**Status:** APPROVED
**Chosen Option:** Option B (Full Chakra Integration)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/IdeMenuButton.tsx` (Menu positioning issue).
    - `src/components/explorer/SettingsModal.tsx` (Native Select usage).
    - `src/components/playground/panels/TypeScaleSelector.tsx` (Native Select usage).
    - `src/components/playground/panels/StudioColorPicker.tsx` (Native Input usage).
    - `src/components/ui/select.tsx` (Snippet available).
    - `src/components/ui/menu.tsx` (Snippet available).

- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3.
    - **Overlays:** Using `Portal` and `fixed` strategy for floating menus.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Chakra v3 `Select` requires `createListCollection` which adds more lines of code per component.
    - **Mitigation:** Use `useMemo` for collections to prevent unnecessary re-renders.

---

## 1. The Vision 👁️

Achieve a high-fidelity "Studio" experience by ensuring all overlays and interactive components adhere to professional design standards. We will decouple floating menus from their layout containers to prevent jarring height shifts and replace all remaining legacy HTML elements (Selects, Inputs) with standardized Chakra UI v3 components. This creates a cohesive, fluid, and predictable user interface.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified that `MenuTrigger` still affects its parent container's layout and that native HTML elements disrupt the visual harmony. The need for "Truly Floating" overlays is critical for the dense "Global Primitives" UI.
- **Why this approach?** Standardizing on Chakra's component set ensures consistent behavior, better accessibility, and superior visual polish across the entire application.

## 3. Core Problem 🚩

- **Layout Jitter:** Menus inside accordions can cause unexpected scroll or height changes if not strictly portalled and fixed.
- **Visual Discontinuity:** Native selects and inputs look inconsistent compared to the rest of the Chakra UI.
- **UX Inconsistency:** Mixing native and custom dropdown interactions creates a fragmented user experience.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Floating IDE Menu** | **Must Have** | Force `fixed` positioning strategy for IDE dropdowns. |
| **Standardized Selects** | **Must Have** | Replace all native selects in Settings and Playground. |
| **Standardized Inputs** | **Must Have** | Replace native inputs in Color Picker with Chakra Input. |
| **Transition Polish** | **Must Have** | Add smooth animations to Menu and Select popovers. |

## 5. Technical Approach 🏗️

1.  **Overlay Optimization:**
    - Update `IdeMenuButton.tsx`: Add `positioning={{ strategy: "fixed", placement: "bottom-end" }}` to `MenuRoot`.
2.  **Select Component Migration:**
    - Refactor `SettingsModal.tsx` to use `SelectRoot` + `createListCollection`.
    - Refactor `TypeScaleSelector.tsx` to use `SelectRoot` + `createListCollection`.
3.  **Input Component Migration:**
    - Refactor `StudioColorPicker.tsx`: Replace `<input>` with `Input` from Chakra.
    - Refactor `StudioColorPicker.tsx`: Replace lightness slider input with Chakra `Slider`.
4.  **Verification:** Ensure no event bubbling or layout shifts occur when opening the new components.

## 6. Success Criteria ✅

- [ ] IDE Menu opens without increasing the height of the Accordion item.
- [ ] Settings Modal uses the custom Chakra Select style.
- [ ] Type Scale selector in the Floating Lab uses the custom Chakra Select style.
- [ ] All inputs in the Color Picker have standardized Chakra focus and border styles.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/020-S1-IDEA-floating-overlays-standardization.md` to create detailed specification.
