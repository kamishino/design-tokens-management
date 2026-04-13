# 💡 IDEA: High-Fidelity UI Standardization & Premium Header

**ID:** 021
**Type:** IDEA
**Slug:** high-fidelity-ui-standardization
**Status:** APPROVED
**Chosen Option:** Option B (The Premium Dashboard)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/TokenViewer.tsx`: Target for Sticky Header refactor.
    - `src/components/explorer/SettingsModal.tsx`: Uses `NativeSelectRoot`, needs `SelectRoot`.
    - `src/components/playground/panels/TypeScaleSelector.tsx`: Uses native `<select>`, needs `SelectRoot`.
    - `src/components/playground/panels/StudioColorPicker.tsx`: Uses `<input type="range">`, needs `Slider`.
    - `src/components/ui/select.tsx`, `slider.tsx`, `menu.tsx`: All necessary snippets are present.

- **✅ Tech Stack Confirmation:**
    - **Frontend:** React + Chakra UI v3.
    - **Styling:** Moving from hardcoded CSS strings to Chakra's system tokens for glassmorphism.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** `windsurf://` and `cursor://` protocols are handled correctly by the `Menu` fixed positioning.
    - **Risk:** Converting all `select` elements to Chakra `Select` requires more boilerplate (collections). 
    - **Mitigation:** Abstract common collection logic if possible.

---

## 1. The Vision 👁️

Transform the application from a "developer tool" into a **"Premium Design Hub"**. We will eliminate the final vestiges of native browser UI elements, replacing them with high-fidelity Chakra UI components that support better accessibility and a cohesive aesthetic. The main `TokenViewer` will receive a sticky, glassmorphic header to anchor the navigation and controls, providing a "Command Center" feel similar to professional design software like Figma or Framer.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a "Sticky Glassmorphism" header and full standardization of native elements. The `MenuTrigger` issue needs a robust fix via "Fixed Positioning".
- **Why Option B?** It achieves the requested polish while ensuring functional stability. By using Chakra's advanced components (Popover-based Select, Slider, Fixed Menu), we solve the "Layout Jitter" problem where UI elements affect their parents' dimensions.

## 3. Core Problem 🚩

- **Visual Discontinuity:** Native browser selects and sliders look "unfinished" next to Chakra's polished components.
- **Layout Instability:** Overlays inside accordions often cause scrolling or height shifts if not portalled correctly with fixed positioning.
- **Header Ergonomics:** The current header disappears on scroll, making it hard to switch projects or access settings from the middle of a long token list.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Sticky Glass Header** | **Must Have** | `TokenViewer` header with `backdropFilter`, `sticky`, and `zIndex`. |
| **Full Select Sync** | **Must Have** | All `NativeSelect` and `<select>` replaced with Chakra `Select`. |
| **Slider Standardization**| **Must Have** | Color picker range inputs replaced with Chakra `Slider`. |
| **Fixed Overlay Strategy**| **Must Have** | All `Menu` and `Select` content forced to `strategy: "fixed"`. |
| **Input Audit** | **Should Have** | Replace any remaining raw `<input>` with Chakra `Input`. |

## 5. Technical Approach 🏗️

1.  **Header Refactor:**
    - Extract the header into a dedicated sub-component or semantic block.
    - Apply `position: "sticky"`, `top: 0`, `bg: "rgba(255,255,255,0.8)"`, and `backdropFilter: "blur(10px)"`.
2.  **Component Replacement:**
    - Implement `SelectRoot` with `createListCollection` in `SettingsModal` and `TypeScaleSelector`.
    - Update `IdeMenuButton`: Use `strategy="fixed"` in `positioning`.
3.  **Audit & Standardize:**
    - Search for `<input`, `<select`, `<button`, `<a`.
    - Replace with `Input`, `Select`, `Button`, `Link`.
4.  **Refactor Layout:** Ensure the `pb` (padding-bottom) of the main container accounts for the sticky header height.

## 6. Success Criteria ✅

- [ ] Header remains visible and blurred when scrolling the token list.
- [ ] Clicking "Open in IDE" dropdown does NOT affect the accordion item's height.
- [ ] No native browser dropdowns or sliders remain in the application.
- [ ] 100% TypeScript compliance with Chakra v3 types.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/021-S1-IDEA-high-fidelity-ui-standardization.md` to create detailed specification.
