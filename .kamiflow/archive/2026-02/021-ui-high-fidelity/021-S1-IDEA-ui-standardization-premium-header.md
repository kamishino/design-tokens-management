# 💡 IDEA: UI Standardization & Premium Header

**ID:** 021
**Type:** IDEA
**Slug:** ui-standardization-premium-header
**Status:** APPROVED
**Chosen Option:** Option B (The Studio Hub)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/TokenViewer.tsx`: Header needs refactor.
    - `src/components/visualizers/TypographyVisualizer.tsx`: Found range inputs and native tables.
    - `src/components/visualizers/GridLayoutVisualizer.tsx`: Found range inputs and native labels.
    - `src/components/explorer/IdeMenuButton.tsx`: Needs fixed positioning.
    - `src/components/ui/`: `select.tsx`, `slider.tsx`, `switch.tsx`, `dialog.tsx` are available.

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI v3.
    - **Overlays:** Portal + Fixed Strategy.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Absolute positioning/fixed strategy might conflict with some viewport containers if not handled carefully with `zIndex`.
    - **Mitigation:** Standardize `zIndex` values for all overlays.

---

## 1. The Vision 👁️

Transform the **Design Token Explorer** into a mission-critical dashboard with professional-grade aesthetics and rock-solid interaction stability. We will implement a **Sticky Glassmorphism Header** to provide constant access to global controls while standardizing every single interaction point—from sliders to checkboxes—using the Chakra UI v3 component suite. This ensures that the tool feels less like a webpage and more like a dedicated design platform.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified that mixed native elements disrupt the visual harmony and that the Header is too static. Event bubbling in the IDE menu is a known pain point that requires a "Fixed" position strategy.
- **Why Option B?** It balances aesthetic polish (Glassmorphism) with functional stability. By using Portals and Fixed positioning for all overlays, we eliminate layout jitters and height-related bugs in Accordion items.

## 3. Core Problem 🚩

- **Visual Discontinuity:** Native browser range inputs and selects look out of place next to Chakra components.
- **Header Ergononomics:** Controls scroll away in long token lists, forcing unnecessary scrolling back to the top.
- **Overlay Jitter:** Popover-style menus inside accordions can trigger parent height changes if not strictly isolated.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Sticky Glass Header** | **Must Have** | Header with `backdropFilter: blur` and `top: 0`. |
| **Slider Standardization**| **Must Have** | Replace all `<input type="range">` with Chakra `Slider`. |
| **Switch Integration** | **Must Have** | Replace checkboxes with Chakra `Switch`. |
| **Fixed Overlay Menu** | **Must Have** | Force `strategy: "fixed"` on all IDE menus. |
| **Chakra Table Sync** | **Must Have** | Replace native HTML tables with Chakra `Table` components. |

## 5. Technical Approach 🏗️

1.  **Header Overhaul:**
    - Refactor `TokenViewer.tsx` header into a sticky wrapper with glassmorphism.
2.  **Visualizer Standardization:**
    - Refactor `TypographyVisualizer.tsx` and `GridLayoutVisualizer.tsx` to use the `Slider` and `Table` Chakra snippets.
3.  **Overlay Hardening:**
    - Update `IdeMenuButton.tsx` and `SettingsModal.tsx` to use `strategy: "fixed"` for all floating content.
4.  **Audit:** Final sweep for any remaining native tags (`<select`, `<input`, `<button`).

## 6. Success Criteria ✅

- [ ] Typing "blue" hides non-matching tokens while the Header stays fixed at the top.
- [ ] Sliders in the Typography playground match the Chakra theme perfectly.
- [ ] Opening the IDE menu inside an accordion does not change the accordion's scroll height or dimensions.
- [ ] No native browser dropdowns or checkboxes exist in the UI.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/021-S1-IDEA-ui-standardization-premium-header.md` to create detailed specification.
