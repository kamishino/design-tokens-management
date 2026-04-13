# 💡 IDEA: Typography Master (Live Scale Engine)

**ID:** 110
**Type:** IDEA
**Slug:** typography-live-engine
**Status:** APPROVED
**Chosen Option:** Option B (The Typography Master)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/TypeScaleSelector.tsx` (UI for selection).
- `src/hooks/usePersistentPlayground.ts` (State and CSS injection logic).

✅ Functions Verified: 
- `usePersistentPlayground`: Injects `:root` styles. Currently only handles raw overrides.
- `oklchToHex`: Not needed for this task, but confirmed math utilities are available if needed.

⚠️ Assumptions Made: 
- Base Font Size (12-18px) maps to `--fontSizeRoot`.
- The entire scale (Step -2 to 8) should be recalculated whenever `--fontSizeRoot` or `--typographyConfigScaleRatio` changes in the overrides.
- REM values are calculated using the dynamic `--fontSizeRoot` as the base.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the Studio's typography into a fully dynamic mathematical engine. We will replace the static Type Scale previews with a functional **Scale Inspector** that controls both the **Base Font Size** and the **Modular Ratio**. The application's CSS engine will automatically compute all 11 hierarchy steps (Step -2 to 8) in real-time, ensuring that every template reacts with 100% mathematical precision to your tuning.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Typography feels "disconnected" if only the ratio changes. By allowing control over the base size (`--fontSizeRoot`), we empower designers to adjust the overall density of the UI. Removing the "Visual Hierarchy Aa" stack reduces clutter, as the templates themselves now provide the best visual feedback.
- **Why this option?** Option B provides the most robust architectural fix. Instead of just updating two variables, it manages the *entire* typography scale as derived state, ensuring that `var(--fontSizeScaleX)` is always correct throughout the session.

## 3. Core Problem 🚩

- Templates don't fully react to scale changes because only the ratio variable is updated.
- No control over the base font size (stuck at 16px).
- Labels in the dropdown are technical (kebab-case) instead of designer-friendly.
- Visual hierarchy previews in the popover are redundant since we have high-fidelity templates.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Base Size Slider** | Must Have | 12px to 18px control for `--fontSizeRoot`. |
| **Title Case Labels** | Must Have | "Major Third" instead of "major-third". |
| **11-Step Calc Engine** | Must Have | Dynamic computation of `--fontSizeScaleMinus2` to `--fontSizeScale8`. |
| **Mixed Unit Injection** | Must Have | Round PX to integers; keep REM as precise decimals. |
| **Remove Aa Stack** | Must Have | Declutter the popover UI. |

## 5. Technical Approach 🏗️

- **Hook Refactor (`usePersistentPlayground.ts`)**:
    - Add a calculation function that takes `baseSize` and `ratio`.
    - Loop from -2 to 8 to generate the full CSS variable set.
    - Inject these calculated rules into the playground `<style>` tag.
- **UI Refactor (`TypeScaleSelector.tsx`)**:
    - Add a `PrecisionSlider` for the Base Size.
    - Transform ratio keys into Title Case for the collection labels.
    - Remove the `Aa` visual hierarchy `Box`.

## 6. Success Criteria ✅

- [ ] Changing the Base Size slider (e.g., to 14px) immediately shrinks all text in the Studio.
- [ ] Changing the Ratio immediately updates the contrast between Headings and Body.
- [ ] Popover remains clean and focused on data and controls.

## 7. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/110-S1-IDEA-typography-live-engine.md` to create detailed specification.
