# 💡 IDEA: Upgrade Color Picker Pro

**ID:** 042
**Type:** IDEA
**Slug:** upgrade-color-picker-pro
**Status:** APPROVED
**Chosen Option:** Option B (The Balanced Pro Standard)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/playground/panels/StudioColorPicker.tsx` (Main anchor point, uses `react-colorful`)
- `src/hooks/useColorWorker.ts` (Handles background color conversions)
- `src/utils/colors.ts` (Contains contrast and gamut logic)
- `src/data/google-fonts.json` (Google Fonts source)

✅ **Functions Verified:**
- `getContrastMetrics()` @ `src/utils/colors.ts`
- `isOutofGamut()` @ `src/utils/colors.ts`
- `convert()` @ `src/hooks/useColorWorker.ts`

✅ **Dependencies Verified:**
- `culori@4.0.2` (Ready for HSL/Oklch precision)
- `react-colorful@5.6.1` (Current UI library)

⚠️ **Assumptions Made:**
- "Space Mono" font needs explicit import in `index.css` or via Chakra Provider.
- Current Sliders in Oklch tab are placeholders and need full logic implementation.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Transform the basic Color Picker into a professional-grade Color Lab. It will provide dual-model control (HSL & Oklch) with real-time synchronization, persistent history for recent colors, and a technical UI aesthetic using monospaced typography for precise value reading.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User requires high precision (Oklch) alongside traditional models (HSL). Synchronization across all pickers is non-negotiable for a smooth workflow. Swatches need to balance "source of truth" (baseColors) with "workflow speed" (Recent Colors).
- **Why this option?** Option B provides the best ROI. It implements essential professional features like `localStorage` persistence and `culori` based sync without the extreme complexity of gamut-mapping UI, while ensuring technical clarity via "Space Mono" font.

## 3. Core Problem 🚩

- **Limited Control:** Current picker only supports HEX/Oklch display, lacking HSL and interactive sliders for fine-tuning.
- **Workflow Friction:** No memory of recently used colors, forcing repetitive hex copying.
- **Visual Clarity:** Default fonts can lead to misreading numbers due to varying character widths.
- **Disconnected Data:** Lack of clear separation between project base colors and temporary swatches.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Sync Sliders (HSL/Oklch)** | Must Have | Fully reactive sliders linked to HexColorPicker |
| **Persistent Recent Colors** | Must Have | Store last 10-20 colors in `localStorage` |
| **Space Mono Integration** | Must Have | Use for HEX code and all numeric parameters |
| **Swatches Divider** | Must Have | Visual separation between Base and Recent sections |
| **Gradient Slider Backgrounds** | Should Have | Visual feedback on slider tracks (e.g., L from black to white) |
| **Gamut Warning Label** | Should Have | Clear indication when Oklch exceeds sRGB |

## 5. Technical Approach 🏗️

- **Color Engine:** Use `culori` for all conversions (hex -> oklch/hsl) to ensure high-precision floating point math.
- **State Management:** Implement a centralized `colorState` that updates all sub-models (HSL/Oklch) whenever the primary HEX changes.
- **Storage:** Create a custom hook `useRecentColors` to manage `localStorage` with a FIFO (First-In-First-Out) queue logic.
- **UI Components:** 
    - Leverage Chakra UI `Tabs` for navigation.
    - Create a reusable `TechValue` component for monospaced numbers.
    - Use `SimpleGrid` for efficient swatch rendering.

## 6. Success Criteria ✅

- [ ] HEX, HSL, and Oklch values update in real-time when dragging any slider or the main picker.
- [ ] Recent colors persist after page refresh.
- [ ] Typography for mã HEX and L/C/H/H/S/L values uses "Space Mono".
- [ ] Swatches tab clearly displays "Base Colors" and "Recent Colors" separated by a Divider.

## 7. Estimated Timeline ⏳

- 3-5 Days (including TDD for conversion logic and UI polishing).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/042-S1-IDEA-upgrade-color-picker-pro.md` to create detailed specification.
