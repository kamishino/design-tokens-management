# 💡 IDEA: Oklch Color Harmony Engine

**ID:** 107
**Type:** IDEA
**Slug:** oklch-harmony-engine
**Status:** APPROVED
**Chosen Option:** Option B (The Generative Dashboard)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/StudioColorPicker.tsx` (Host component confirmed).
- `src/utils/colors.ts` (Oklch conversion and gamut logic confirmed).

✅ Functions Verified: 
- `oklchToHex`: Required for rendering generated harmony swatches.
- `hexToOklch`: Required to derive the base for rotations.

⚠️ Assumptions Made: 
- "Randomized Variance" means applying a small random delta (e.g., ±0.05 L, ±0.02 C) to each generated color to make the harmony feel less "mechanical".
- The Dice button will be placed inside the `Box` preview area in the `StudioColorPicker` header.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Empower designers to discover sophisticated color palettes using the mathematical precision of the Oklch color space. We will implement a "Generative Harmony Lab" triggered by a Dice icon. This lab will allow users to rotate through 10+ harmony methods—from classic Triadic to technical Clash—with built-in randomization for Lightness and Chroma to create vibrant, organic-feeling variations.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** While manual tuning is essential, designers often need a "starting point" or a way to find mathematically perfect relationships. Standard HSL harmonies often produce inconsistent perceptual results; Oklch ensures that harmonies maintain consistent lightness and chroma where intended.
- **Why this option?** Option B provides a high-fidelity interaction model. Using a popover with a grid of methods and a "vibrant" toggle gives the user both control and surprise (the "Dice" feel).

## 3. Core Problem 🚩

- Designers struggle to manually calculate color rotations (e.g., "what is the complementary of this blue in Oklch?").
- Manual palette creation can feel repetitive or "stiff" without natural variance.
- No centralized tool in the Studio to explore color theory relationships.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Generative Math** | Must Have | Implement 10 Oklch-based harmony rotation methods. |
| **Floating Dice FAB** | Must Have | `LuDice5` icon positioned on the color preview box. |
| **Vibrant Mode** | Must Have | Apply random +/- C and L to generations. |
| **Harmony Gallery** | Must Have | Popover showing generated swatches with click-to-apply. |
| **Custom Methods** | Must Have | Specific logic for "Clash" and "Double Split" as provided. |

## 5. Technical Approach 🏗️

- **Math Layer**: Create a `getHarmonies(l, c, h, method, vibrant)` utility.
- **UI Layer**:
    - Add a `Popover` to the `StudioColorPicker` header.
    - Trigger is an `IconButton` (Dice) positioned absolutely over the color preview.
    - Content is a grid of harmony types + a swatch preview area.
- **State**: The generated harmony is a transient local state in the popover.

## 6. Success Criteria ✅

- [ ] Clicking the Dice icon opens the Harmony Lab.
- [ ] Selecting "Triadic" generates 2 additional colors correctly rotated in Oklch space.
- [ ] "Double Split" generates the 4 specific offsets provided by the user.
- [ ] Clicking a generated swatch updates the main color picker.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/107-S1-IDEA-oklch-harmony-engine.md` to create detailed specification.
