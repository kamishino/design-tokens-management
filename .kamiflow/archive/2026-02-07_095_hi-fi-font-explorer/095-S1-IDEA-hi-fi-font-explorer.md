# 💡 IDEA: High-Contrast Typography Gallery

**ID:** 095
**Type:** IDEA
**Slug:** hi-fi-font-explorer
**Status:** APPROVED
**Chosen Option:** Option B (The High-Contrast Gallery)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/FontExplorer.tsx` (Grid logic exists)
- `src/components/playground/FloatingLab.tsx` (Contains the font trigger button)

✅ Functions Verified: 
- `FontCard`: Currently prioritizes preview text over font name.
- `FloatingLab`: Font button is a generic "Font" label.

⚠️ Assumptions Made: 
- Designers prefer seeing the font name rendered in its own typeface to quickly judge its character.
- The `currentFamily` string in `FloatingLab` can be easily parsed to show the primary family name.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Elevate the Typography Studio experience by making the selection process unmistakable and visually striking. The Floating Bar will now act as a status dashboard, showing the currently active font name. Inside the gallery, the visual hierarchy is flipped: font names are now the "Hero", rendered in their own unique typeface to showcase their personality, with large selection indicators for a professional design-tool feel.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current gallery cards feel "muted" because the font names are tiny and gray. Furthermore, the Floating Bar doesn't provide feedback on what's active, forcing the user to open the explorer just to check.
- **Why this option?** Option B directly solves the "visibility" pain by giving font names the prominence they deserve and binding the active selection back to the main control bar.

## 3. Core Problem 🚩

- Font names are too small and muted in the gallery cards.
- Preview text takes up too much visual weight when it's not always needed.
- No "Active" state feedback in the Floating Bar.
- Selected state in the gallery is too subtle.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Hero Font Names** | Must Have | Render font name as the card title (16px+, Bold) in its own typeface. |
| **Subtle Previews** | Must Have | Reduce preview text to a secondary, smaller caption. |
| **Active Label in Bar** | Must Have | "Font" button in Lab now shows "Montserrat", "Inter", etc. |
| **Checkmark Overlay** | Must Have | High-contrast visual checkmark on selected cards. |
| **Category Badges** | Should Have | Visual badges for Sans/Serif/Mono on every card. |

## 5. Technical Approach 🏗️

- **FloatingLab.tsx**: Update the Font Popover trigger to derive the display name from the `overrides['--fontFamilyBase']` string.
- **FontExplorer.tsx**:
    - Refactor `FontCard` layout to put `<Text fontFamily={font.family}>` as the primary heading.
    - Add a `LuCheck` icon in a circular badge for the `isSelected` state.
- **Styling**: Use higher contrast colors (`gray.800` or `blue.600`) for the font names.

## 6. Success Criteria ✅

- [ ] Floating Bar displays the name of the currently active font.
- [ ] Font Gallery cards clearly emphasize the typeface name over the preview string.
- [ ] Selected fonts have a clear checkmark icon.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/095-S1-IDEA-hi-fi-font-explorer.md` to create detailed specification.
