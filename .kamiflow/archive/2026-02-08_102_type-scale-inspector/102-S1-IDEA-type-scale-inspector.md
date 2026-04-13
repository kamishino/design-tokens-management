# 💡 IDEA: Type Scale Inspector (Pro)

**ID:** 102
**Type:** IDEA
**Slug:** type-scale-inspector
**Status:** APPROVED
**Chosen Option:** Option C (The Scale Inspector)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/TypeScaleSelector.tsx` (Current dropdown found)
- `src/components/playground/FloatingLab.tsx` (Trigger point found)
- `tokens/global/base/scale.json` (Source of available ratios)

✅ Functions Verified: 
- `updateOverride`: Used to sync ratio changes to `--typographyConfigScaleRatio`.

⚠️ Assumptions Made: 
- The base font size for calculations is 16px (standard).
- A range of Step -1 to Step 5 provides enough context for the visualization.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Elevate the Typography Studio with a dedicated **Type Scale Inspector**. Instead of a blind dropdown selection, designers will have a data-rich popover that visualizes the "steepness" of the hierarchy and provides the exact mathematical values (PX/REM) for every step in the scale. This transforms the ratio from a number into an actionable design tool.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Mathematical ratios are abstract. Designers need to see how a "1.250" ratio actually affects the difference between a H1 and a Body text. Furthermore, having the raw values available helps in verifying implementation details.
- **Why this option?** Option C was chosen for its high information density. It provides visual, mathematical, and interactive feedback in a single compact panel, aligning with our "Pro Tool" philosophy.

## 3. Core Problem 🚩

- Current dropdown is "blind"—no preview of the hierarchy.
- No visibility into the calculated pixel values of the tokens.
- UI is inconsistent with the new "Popover" pattern used for Colors and Fonts.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Ratio Dashboard** | Must Have | Button in Floating Bar showing the current ratio (e.g. 1.250). |
| **Scale Visualizer** | Must Have | Vertical stack of text previews showing the growth of the scale. |
| **Value Table** | Must Have | Calculated PX and REM values for Step -1 to Step 5. |
| **High-Fi Select** | Must Have | Dropdown relocated inside the Popover for a cleaner bar. |

## 5. Technical Approach 🏗️

- **Refactor `TypeScaleSelector.tsx`**:
    - Add a state-less visualizer component.
    - Implement a calculation table using the formula: `16 * (ratio ^ step)`.
    - Use Chakra's `VStack` and `Table` for layout.
- **Update `FloatingLab.tsx`**:
    - Wrap the trigger button in a `Popover`.
    - Display only the numeric ratio in the trigger button.

## 6. Success Criteria ✅

- [ ] Floating Bar shows only the active ratio number.
- [ ] Popover displays a vertical text preview.
- [ ] Table shows correct mathematical calculations for at least 6 steps.

## 7. Estimated Timeline ⏳

- 45 minutes.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/102-S1-IDEA-type-scale-inspector.md` to create detailed specification.
