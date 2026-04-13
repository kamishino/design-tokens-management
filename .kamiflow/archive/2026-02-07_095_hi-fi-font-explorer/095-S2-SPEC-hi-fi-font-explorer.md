# 📋 SPEC: High-Contrast Typography Gallery

**ID:** 095
**Type:** SPEC
**Slug:** hi-fi-font-explorer
**Status:** DRAFT
**Parent IDEA:** [095-S1-IDEA-hi-fi-font-explorer.md](./095-S1-IDEA-hi-fi-font-explorer.md)

---

## 1. Objective 🎯
Redesign the Font Explorer UI to emphasize typeface identity and provide immediate visual feedback on the active selection in the main Floating Bar.

## 2. User Stories 👤
- **As a Designer**, I want to see the name of the font clearly so I can build a mental map of my brand's typefaces.
- **As a User**, I want to know which font is active just by looking at the Floating Bar without clicking.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Font Name Parsing
In `FloatingLab.tsx`, we need to extract the first family from the font stack string:
- Input: `"Montserrat", sans-serif`
- Output: `Montserrat`

### 3.2 Card Layout Hierarchy
1. **Header (HStack)**: Category Badge (Left) + Checkmark (Right, if selected).
2. **Title (Heading)**: Font Family Name (e.g., "Inter") rendered in its own typeface.
3. **Caption (Text)**: Preview Text (e.g., "Design Tokens").

## 4. Acceptance Criteria ✅
- [ ] Floating Bar "Font" button label is replaced by the active font name.
- [ ] `FontCard` uses its own typeface for its title.
- [ ] Selected cards show a `LuCheckCircle` icon.
- [ ] Font names are `bold` and at least `16px`.

## 5. Implementation Strategy 🏗️
- **Phase 1: Lab Feedback**: Update the trigger in `FloatingLab.tsx` to be dynamic.
- **Phase 2: Card Refactor**: Update the `FontCard` component in `FontExplorer.tsx` with the new hierarchy.
- **Phase 3: Visual Polish**: Add transitions and shadows to selected states.

## 6. Edge Cases 🚩
- **Long Font Names**: Ensure truncation or wrapping doesn't break the grid.
- **Loading State**: If a font isn't loaded yet, it falls back to system sans-serif (handled by browser).

---

**Next:** Generate S3-BUILD.
