# 📋 SPEC: Design System Atlas (Style Auditor)

**ID:** 103
**Type:** SPEC
**Slug:** design-system-atlas
**Status:** DRAFT
**Parent IDEA:** [103-S1-IDEA-design-system-atlas.md](./103-S1-IDEA-design-system-atlas.md)

---

## 1. Objective 🎯
Implement a comprehensive, reactive Kitchen Sink template named "Style Atlas" to serve as the primary audit tool for design tokens.

## 2. User Stories 👤
- **As a Designer**, I want to see all my font sizes in a ladder so I can verify the "steepness" of my type scale.
- **As a Developer**, I want to see how my components respond to token changes in a single view to catch visual regressions.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Atlas Sections
| Section | Tokens Tested |
| :--- | :--- |
| **Typography** | `fontFamilyHeading`, `fontFamilyBody`, `fontSizeScale-1` to `fontSizeScale7` |
| **Color Palette** | `brandPrimary`, `brandSecondary`, `brandAccent`, `textPrimary`, `bgCanvas` |
| **Components** | `radius1`-`radius4`, `shadowX` |

### 3.2 Component Mapping
- **Buttons:** Solid, Outline, Ghost (Primary/Secondary/Accent).
- **Inputs:** Default, Hover, Focus, Error.
- **Cards:** Diverse radius values and shadow depths.

## 4. Acceptance Criteria ✅
- [ ] `StyleAtlas.tsx` created and exported.
- [ ] `StudioView.tsx` templates list includes `Style Atlas`.
- [ ] Default template is set to `atlas`.
- [ ] Navigation ToC is sticky and functional.
- [ ] All elements use `var(--tokens)` for full reactivity.

## 5. Implementation Strategy 🏗️
- **Phase 1: Foundation Layout**: Build the Type Scale ladder and Color grid.
- **Phase 2: Component Suite**: Build the Button and Input galleries.
- **Phase 3: Studio Wiring**: Update `StudioView` state and routing.

## 6. Edge Cases 🚩
- **Z-Index:** Ensure the sticky ToC doesn't conflict with the Studio Toolbar (z-index check).
- **Responsiveness:** Use `SimpleGrid` to ensure the Atlas is readable on smaller viewports.

---

**Next:** Generate S3-BUILD.
