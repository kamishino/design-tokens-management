# 💡 IDEA: Precision Color Picker (Pro Lab)

**ID:** 101
**Type:** IDEA
**Slug:** precision-color-picker
**Status:** APPROVED
**Chosen Option:** Option B (The Pro Lab)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/StudioColorPicker.tsx` (Component logic)
- `src/hooks/useColorSync.ts` (State management)
- `src/utils/colors.ts` (Conversion math)

✅ Functions Verified: 
- `useColorSync`: Supports updating from HEX, HSL, and Oklch.
- `Slider`: Chakra UI based slider component.

✅ Dependencies Verified: 
- `react-colorful`: Provides the base visual picker.
- `@chakra-ui/react`: UI library for layout and Tabs.

⚠️ Assumptions Made: 
- Real-time HEX validation means the component should handle invalid inputs gracefully (e.g., ignoring or showing error) before calling `onChange`.
- Removing "Smart Suggestions" means deleting `useColorWorker` usage and the "Smart ✨" tab.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the Color Picker into a professional-grade "Precision Lab". We will replace the automated suggestions with high-fidelity manual controls, providing elite designers with surgical precision across three distinct color models: HEX, HSL, and Oklch.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Chef prefers manual control over AI suggestions. Designers need full access to the HSL and Oklch dimensions to craft accessible and vibrant palettes. The current UI is too focused on "suggestions" which takes up valuable space.
- **Why this option?** Option B (Balanced) provides the best UX by organizing controls into dedicated tabs and adding visual enhancements like slider gradients, making the tool feel like a premium design application (like Figma or Photoshop).

## 3. Core Problem 🚩

- Smart suggestions are unwanted and clutter the interface.
- Only a partial set of HSL and Oklch controls are available.
- No direct HEX input for quick copy-pasting.
- Layout doesn't scale well for professional use.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **HEX Input Dashboard** | Must Have | Editable input in the header with validation. |
| **Full HSL Sliders** | Must Have | H (0-360), S (0-100), L (0-100). |
| **Full Oklch Sliders** | Must Have | L (0-1), C (0-0.3), H (0-360). |
| **Tabbed Control** | Must Have | HSL, Oklch, and Swatches in separate tabs. |
| **Remove Smart ✨** | Must Have | Eliminate suggestions tab and hook. |
| **Slider Gradients** | Should Have | Dynamic backgrounds for slider tracks. |

## 5. Technical Approach 🏗️

- **Header:** Refactor the top section to include a large `Input` for HEX. Use `updateFromHex` on change.
- **Tabs:** 
    - `Tab 1: HSL`: 3 sliders mapped to `coords.hsl`.
    - `Tab 2: Oklch`: 3 sliders mapped to `coords.oklch`.
    - `Tab 3: Swatches`: Move swatches logic here.
- **Cleanup:** Remove `suggestions` state and `useColorWorker` calls.

## 6. Success Criteria ✅

- [ ] HEX input allows direct typing and updates the picker.
- [ ] 3 HSL sliders work independently.
- [ ] 3 Oklch sliders work independently.
- [ ] No more "Smart Alternatives" section.

## 7. Estimated Timeline ⏳

- 45 minutes.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/101-S1-IDEA-precision-color-picker.md` to create detailed specification.
