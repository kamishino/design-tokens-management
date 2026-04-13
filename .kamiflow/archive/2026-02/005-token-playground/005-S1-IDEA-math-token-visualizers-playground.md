# 💡 IDEA: Math-based Token Visualizers & Playground

**ID:** 005
**Type:** IDEA
**Slug:** math-token-visualizers-playground
**Status:** APPROVED
**Chosen Option:** Option B (The Interactive Playground)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/TokenViewer.tsx` (Current Dashboard implementation).
    - `public/tokens/brand-a/app-1/variables.css` (Contains grid and typography scale variables).
    - `src/hooks/useTokenLoader.ts` (For dynamic style injection).

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI (Sliders, Tabs, Modals).
    - **State Management:** React `useState` for playground overrides.
    - **Styling:** CSS Variables injection into `:root`.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** CSS variables for typography follow the `--fontSizeScaleMinus2` to `--fontSizeScale8` naming convention.
    - **Risk:** Large number of CSS variables might make the "computedStyle" approach slow. Mitigation: Filter only relevant variables for each visualizer.

---

## 1. The Vision 👁️

Transform the static Dashboard into an **Interactive Design Lab**. We will introduce specialized visualizers for Typography (Modular Scale) and Layout (Grid System). Beyond just viewing, users will be able to "live-edit" parameters like the Scaling Ratio or Grid Gutter using interactive sliders, seeing the results instantly on the UI before any code is committed. This bridges the gap between design theory and technical implementation.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a mix of Spec Sheets (Typography) and Overlays (Grid). Interaction is highly desired (temporary editing). Reading from CSS variables is the preferred data source for simplicity.
- **Why Option B?** It offers the highest value-to-complexity ratio. By manipulating CSS variables in memory, we provide a "Real-time Playground" without the overhead of a full backend or complex JSON synchronization logic (Option C).

## 3. Core Problem 🚩

- **Abstract Data:** Numbers like `1.25` (ratio) or `12` (columns) are hard to visualize in a raw list.
- **Trial & Error:** Currently, changing a design parameter requires: Edit JSON -> Build -> Refresh. This is too slow for creative exploration.
- **Blind Implementation:** Developers often implement layouts without knowing if the grid tokens are actually working as intended.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Typography Spec Sheet** | **Must Have** | Table showing Step -> Size -> Sample Text. |
| **Modular Scale Sliders** | **Must Have** | Live-edit `--typographyConfigScaleRatio` and `--fontSizeRoot`. |
| **Grid Component Preview** | **Must Have** | Visual box showing 12 columns with real-time gutter updates. |
| **Grid Overlay** | **Must Have** | Global toggle to show red column bars over the whole app. |
| **Temporary Override** | **Must Have** | Logic to inject modified variables into a `<style>` tag in `head`. |
| **Reset Interaction** | **Should Have** | One-click button to revert to the built project tokens. |

## 5. Technical Approach 🏗️

1.  **Visualizer Architecture:** Create `src/components/visualizers/` with `TypographyVisualizer.tsx` and `GridLayoutVisualizer.tsx`.
2.  **Playground State:** Implement a `useTokenPlayground` hook to manage local overrides.
3.  **Variable Injection:** Modified values will be written to a special `<style id="playground-overrides">` tag.
4.  **UI Updates:**
    - Add a "Playground" mode to the dashboard.
    - Implement the Grid Overlay using a fixed `position: fixed` container with `pointer-events: none`.
5.  **Refactor:** Modularize `TokenViewer.tsx` to use Tabs (Colors | Typography | Layout).

## 6. Success Criteria ✅

- [ ] Typography scale updates instantly when the Ratio slider is moved.
- [ ] Grid Overlay aligns perfectly with the Dashboard content when toggled.
- [ ] Users can see the exact pixel value calculated for each modular step.
- [ ] Resetting the playground restores the original built tokens.

## 7. Estimated Timeline ⏳

2 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/005-S1-IDEA-math-token-visualizers-playground.md` to create detailed specification.
