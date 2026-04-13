# 💡 IDEA: The Realtime Token Lab (Sync Studio)

**ID:** 006
**Type:** IDEA
**Slug:** realtime-token-lab-sync-studio
**Status:** APPROVED
**Chosen Option:** Option B (The Sync Studio)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `vite.config.ts` (Target for adding the Local Bridge API).
    - `src/hooks/useTokenPlayground.ts` (Existing override logic to be extended).
    - `tokens/clients/` (Target for "Apply to Project" writes).

- **✅ Tech Stack Confirmation:**
    - **Color Logic:** `culori` (Required for Okhsl/APCA).
    - **Local Bridge:** Vite Dev Server middleware (for saving files).
    - **UI:** Chakra UI + Floating Action Bar pattern.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Writing to JSON files directly from the browser requires a node bridge.
    - **Mitigation:** Implement a simple Vite plugin that exposes a `/api/save-token` endpoint.
    - **Assumption:** User is comfortable installing `culori`.

---

## 1. The Vision 👁️

Bridge the gap between "Experimentation" and "Implementation". We will build a high-performance **Floating Playground Bar** that allows real-time manipulation of Semantic tokens using advanced color spaces (Okhsl) and accessibility standards (APCA/WCAG 3.0). Most importantly, we will add a **"Sync Engine"** that allows designers to "Apply" their visual experiments directly back into the project's source JSON files with a single click.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a "Realtime Colors" experience. Needs advanced color pickers (Okhsl), contrast checks (APCA), and direct project application (Sync to JSON). Spacing should be 4px-based, and fonts should pull from Google Fonts.
- **Why Option B?** It moves the tool from a "Viewer" to a "Creator". The local bridge API is a powerful DX multiplier, eliminating the manual "copy-paste from UI to JSON" loop.

## 3. Core Problem 🚩

- **Friction:** Currently, updating a token requires finding the right JSON file, manually editing, and rebuilding.
- **Accessibility Blindness:** No immediate feedback on whether a color choice meets contrast standards.
- **Limited Color Logic:** Standard HSL is non-intuitive for human perception; Okhsl provides better lightness control.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Floating Lab Bar** | **Must Have** | Collapsible UI bar containing key semantic controls. |
| **Advanced Color Picker**| **Must Have** | Support for HEX, HSL, and Okhsl using `culori`. |
| **Contrast Dashboard** | **Must Have** | Display WCAG 2.1 and WCAG 3.0 (APCA) scores. |
| **Local Sync Engine** | **Must Have** | Vite bridge to save token overrides back to source JSON. |
| **Google Fonts Sync** | **Should Have** | Search and apply font-families dynamically. |
| **Reference Picker** | **Should Have** | Dropdown to link a Semantic token to a PrimitiveSwatch. |
| **4px Spacing Ruler** | **Should Have** | Slider for base spacing increment (default 4px). |

## 5. Technical Approach 🏗️

1.  **Dependency:** Install `culori` for math-heavy color operations.
2.  **Local Bridge (Vite):** Add a `configureServer` hook in `vite.config.ts` to handle POST requests to `./tokens/`.
3.  **UI Component:** Create `src/components/playground/FloatingLab.tsx` with absolute/fixed positioning.
4.  **Color Space Engine:** Implement utility functions to convert between Okhsl and HEX for the CSS variable injection.
5.  **Accessibility Utility:** Use `culori` to calculate APCA (L*) and WCAG contrast ratios on every color change.
6.  **Persistence:** Implement an "Apply Changes" button that sends the current `overrides` object to the Vite Bridge.

## 6. Success Criteria ✅

- [ ] Moving a slider in the Floating Bar updates the UI colors and font-family instantly.
- [ ] Contrast scores (WCAG/APCA) are displayed and update in real-time.
- [ ] Clicking "Apply to Project" permanently updates the target JSON file in `tokens/clients/...`.
- [ ] Users can pick a primitive color (e.g., `blue.500`) as a reference for a semantic token (`brand.primary`).

## 7. Estimated Timeline ⏳

3 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/006-S1-IDEA-realtime-token-lab-sync-studio.md` to create detailed specification.
