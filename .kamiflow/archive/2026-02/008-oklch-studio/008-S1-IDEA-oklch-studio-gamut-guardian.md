# 💡 IDEA: Oklch Studio & Gamut Guardian

**ID:** 008
**Type:** IDEA
**Slug:** oklch-studio-gamut-guardian
**Status:** APPROVED
**Chosen Option:** Option C (The Gamut Guardian)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/playground/FloatingLab.tsx` (Popover logic source).
    - `src/components/playground/panels/StudioColorPicker.tsx` (Color logic UI).
    - `src/utils/colors.ts` (Math engine).

- **✅ Tech Stack Confirmation:**
    - **Color Logic:** `culori` (Supports Oklch, Gamut checking, and APCA).
    - **UI Library:** Chakra UI v3 (Namespace components).

- **⚠️ Assumptions & Risks:**
    - **Risk:** Popover positioning issues in Chakra v3 often stem from parent `overflow` or `transform` properties.
    - **Risk:** Oklch colors with high Chroma cannot be represented in standard HEX (sRGB).
    - **Mitigation:** Use `culori.inGamut('rgb')` to detect out-of-gamut colors and show a visual warning. Use `culori.toGamut('rgb')` for HEX fallback.

---

## 1. The Vision 👁️

Transform the Color Lab into a **Perceptually Uniform Engine** powered by **Oklch**. Unlike HSL, Oklch allows designers to manipulate color intensity (Chroma) and hue without affecting the perceived brightness (Lightness). We will also implement a **"Gamut Guardian"** system that warns users when they stray into colors that current monitors (sRGB) cannot display, while automatically calculating the nearest safe HEX fallback for production use.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User reports a layout-breaking Popover bug. User is experienced with Oklch and prefers it over Okhsl. Dual-contrast support (WCAG 2.1 + APCA) is mandatory for professional auditability.
- **Why Option C?** It provides the most "Professional" experience. A design tool that lets you pick "impossible" colors without warning is dangerous. Adding Gamut Mapping makes this a production-ready system.

## 3. Core Problem 🚩

- **UI Instability:** Popovers are currently increasing page height and rendering incorrectly, likely due to fixed positioning conflicts.
- **Color Distortion:** HSL math causes "Lightness shift" (e.g., yellow looks much brighter than blue at the same 'L' value). Oklch solves this.
- **Silent Failure:** High-Chroma colors in Oklch look great in theory but "break" or look dull when converted to HEX for CSS without proper mapping.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Popover Fix** | **Must Have** | Correct positioning using `portaled` and `placement` anchors. |
| **Oklch Lab** | **Must Have** | Sliders for Lightness (L), Chroma (C), and Hue (h). |
| **HSL Controls** | **Must Have** | Sliders for Hue (H), Saturation (S), and Lightness (L) alongside Oklch. |
| **APCA Integration** | **Must Have** | Full WCAG 3.0 (APCA) scoring next to WCAG 2.1. |
| **Gamut Warning** | **Must Have** | Visual alert (icon/badge) when a color is "Out of sRGB Gamut". |
| **sRGB Mapping** | **Must Have** | Automated nearest-color fallback for HEX generation. |
| **Uniform UI** | **Should Have** | Ensure the UI doesn't shift when panels open. |

## 5. Technical Approach 🏗️

1.  **Refactor `colors.ts`:** Switch from `okhsl` to `oklch`. Add `isOutofGamut(color)` and `mapToRGB(color)` using `culori`.
2.  **Refactor `StudioColorPicker`:**
    - Update sliders to L: 0-1, C: 0-0.4, h: 0-360.
    - Add a "Gamut Warning" icon that appears when `!inGamut(color)`.
3.  **Fix `FloatingLab` Popovers:** Use `Popover.Positioner` properly and ensure the `fixed` container has `overflow: visible`.
4.  **APCA Engine:** Refine the APCA calculation using the standard formula (Lc).

## 6. Success Criteria ✅

- [ ] Popover opens upwards/correctly without adding scrollbars to the page.
- [ ] Moving Chroma slider does not change the perceived Lightness of the color.
- [ ] A warning appears when selecting a neon-like Oklch color that sRGB can't handle.
- [ ] "Apply to Project" saves a safe, mapped HEX value to the JSON.

## 7. Estimated Timeline ⏳

1.5 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/008-S1-IDEA-oklch-studio-gamut-guardian.md` to create detailed specification.
