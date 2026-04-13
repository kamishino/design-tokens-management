# 💡 IDEA: Professional Design Panels & Font Sync

**ID:** 007
**Type:** IDEA
**Slug:** pro-design-panels-font-sync
**Status:** APPROVED
**Chosen Option:** Option B (The Studio Panels)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/playground/FloatingLab.tsx` (Target for panel integration).
    - `src/utils/colors.ts` (Core color math to be used in panels).
    - `index.html` (Google Font preconnects exist).

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI + `react-colorful` (for color pickers).
    - **Animation:** `framer-motion` (already in devDependencies).
    - **Fonts:** Google Fonts API (Web-based fetch).

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Google Fonts API can be accessed without a key for basic metadata (or we use a curated list).
    - **Risk:** Dynamically loading hundreds of fonts might slow down the UI. Mitigation: Implement lazy loading and virtual lists for font preview.
    - **Risk:** Replacing native pickers with custom ones increases logic complexity (state management).

---

## 1. The Vision 👁️

Elevate the **Design Token Manager** to a professional-grade Design Engine. We will replace primitive HTML native inputs with high-fidelity **Studio Panels**. This includes a sophisticated Color Lab supporting Okhsl and a **Font Explorer** that allows designers to browse, preview, and apply Google Fonts dynamically. The system will intelligently "Prepend" selected fonts to existing fallback stacks, ensuring safety and performance while maintaining a Single Source of Truth.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants to move away from native inputs towards a specialized UI. Preference for Okhsl/HSL/HEX support and curated/searchable Google Fonts. Requirement to "Append" (prepend) fonts to fallback stacks instead of simple overwriting.
- **Why Option B?** It hits the "Sweet Spot" of professional aesthetics and technical feasibility. Using `react-colorful` provides a robust base, while custom Okhsl sliders provide the specialized design control requested.

## 3. Core Problem 🚩

- **Unprofessional UX:** Native HTML color/font pickers look out of place in a modern Design Tool.
- **Color Perception:** RGB/HSL math is not perceptually uniform; Okhsl is needed for better palette building.
- **Font Fragmentation:** No easy way to preview and apply different typography styles without manual CSS editing.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Studio Color Panel** | **Must Have** | Custom popover with `react-colorful`, HEX/HSL/Okhsl sliders. |
| **Google Font Explorer** | **Must Have** | Searchable list of fonts with live preview using dynamic `@import`. |
| **Smart Font Prepending** | **Must Have** | Logic to add new font to the front of the existing token string. |
| **Dynamic Style Injection** | **Must Have** | Inject `@import` for selected Google Fonts into document head. |
| **Primitive Reference UI** | **Should Have** | Ability to choose from existing color swatches as aliases. |
| **Panel Animations** | **Should Have** | Smooth enter/exit transitions using `framer-motion`. |

## 5. Technical Approach 🏗️

1.  **Dependencies:** Install `react-colorful`.
2.  **Color Panel:** 
    - Wrap `RgbaColorPicker` (or similar) in a Chakra `Popover`.
    - Build custom Okhsl sliders that map to the internal HEX state.
3.  **Font Panel:**
    - Fetch/Define a list of top 100 Google Fonts.
    - Implement a `VirtualList` or simple filtered grid for performance.
    - Dynamically generate Google Font URLs based on selection.
4.  **Token Logic:**
    - Update `FloatingLab` to handle complex string manipulation for font-families (e.g. `NewFont, {fontFamily.base}`).
5.  **Integration:** Refactor `FloatingLab` components into smaller sub-components (`ColorPanel`, `FontPanel`).

## 6. Success Criteria ✅

- [ ] Color picker correctly handles and displays Okhsl values.
- [ ] Selecting a font in the Explorer prepends it to the UI and updates the playground.
- [ ] "Apply to Project" saves the prepended font stack to the JSON SSOT.
- [ ] UI remains performant while searching through fonts.

## 7. Estimated Timeline ⏳

2 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/007-S1-IDEA-pro-design-panels-font-sync.md` to create detailed specification.
