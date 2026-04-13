# 💡 IDEA: High-Fidelity Studio Theming

**ID:** 093
**Type:** IDEA
**Slug:** high-fidelity-studio-theming
**Status:** APPROVED
**Chosen Option:** Option B (The High-Fidelity Mirror)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/studio/templates/LandingPage.tsx`
- `src/components/studio/templates/Dashboard.tsx`
- `src/components/studio/templates/ProductDetail.tsx`
- `src/components/playground/FloatingLab.tsx`

✅ Functions Verified: 
- `FloatingLab` manages: `--brandPrimary`, `--brandSecondary`, `--brandAccent`, `--textPrimary`, `--bgCanvas`.
- Current templates use a mix of hardcoded Chakra values and some CSS variables.

⚠️ Assumptions Made: 
- Designers want to see how "Accent" and "Secondary" colors interact with "Primary".
- The user prefers `--bgCanvas` for major sections and `gray.50` for secondary elevations.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the Design Studio templates into high-fidelity mirrors of the design system's semantic channels. Every template will be fully instrumented to respond to the 5 key color tokens (Primary, Secondary, Accent, Text, Background), allowing designers to visualize complete theme transformations instantly.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** While the current Studio shows templates, they are largely static grays and blues. The "Secondary" and "Accent" channels are virtually invisible in the examples, and the "Text" color is hardcoded, preventing accessibility testing for dark themes or low-contrast variations.
- **Why this option?** Option B provides a contextual mapping that mimics real design system usage (e.g., using Accent for badges, Secondary for borders). This gives the user more "design leverage" than just replacing every blue with primary.

## 3. Core Problem 🚩

- Studio examples are not "Live" mirrors of the 5 semantic color tokens.
- Designers cannot test the visual weight of Secondary and Accent colors in layout.
- Accessibility (Text/Background contrast) cannot be visually verified across the full page.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Landing Page Sync** | Must Have | Map `--brandSecondary` to secondary buttons and `--brandAccent` to badges. |
| **Dashboard Sync** | Must Have | Map `--textPrimary` to all headings and `--brandAccent` to trend highlights. |
| **E-Commerce Sync** | Must Have | Map `--brandAccent` to price tags and Special Edition markers. |
| **Surface Alternation** | Must Have | Use `--bgCanvas` for primary sections and `gray.50` for secondary ones. |
| **Contrast Guard** | Should Have | Use `--textPrimary` for all copy to test readability against the background. |

## 5. Technical Approach 🏗️

- **Template Instrumentation**:
    - Update `LandingPage.tsx`: Replace `bg="white"` with `bg="var(--bgCanvas)"` in hero and alternating sections.
    - Update `Dashboard.tsx`: Map `bg="white"` containers to `--bgCanvas`.
    - Update `ProductDetail.tsx`: Use `--brandAccent` for the "SPECIAL EDITION" badge and price text.
- **Variable Injection**: Ensure all key Chakra components (`Heading`, `Text`, `Box`) use the `var(...)` syntax for their color and background properties.

## 6. Success Criteria ✅

- [ ] Changing `--brandAccent` in the Lab updates the price color in ProductDetail.
- [ ] Changing `--brandSecondary` updates the outlined buttons in LandingPage.
- [ ] Changing `--bgCanvas` to a dark color while changing `--textPrimary` to light maintains a readable UI.

## 7. Estimated Timeline ⏳

- 1.5 hours (Detailed JSX refactoring).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/093-S1-IDEA-high-fidelity-studio-theming.md` to create detailed specification.
