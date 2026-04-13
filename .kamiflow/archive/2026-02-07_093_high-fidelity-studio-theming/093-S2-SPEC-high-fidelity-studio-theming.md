# 📋 SPEC: High-Fidelity Studio Theming

**ID:** 093
**Type:** SPEC
**Slug:** high-fidelity-studio-theming
**Status:** DRAFT
**Parent IDEA:** [093-S1-IDEA-high-fidelity-studio-theming.md](./093-S1-IDEA-high-fidelity-studio-theming.md)

---

## 1. Objective 🎯
Instrument the three Studio templates to fully support and visualize the 5 semantic design token channels.

## 2. User Stories 👤
- **As a Brand Designer**, I want to see my Accent color used for callouts and price tags so I can judge its visual impact.
- **As a UI Designer**, I want to toggle between different Background/Text combinations to verify accessibility across the entire page.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Mapping Table

| Variable | Logic / Target |
| :--- | :--- |
| `--brandPrimary` | Solid CTAs, Active States, Logo marks. |
| `--brandSecondary` | Ghost Buttons, Borders, Inline links. |
| `--brandAccent` | Badges ("NEW", "SALE"), Price Tags, Decorative Glows. |
| `--textPrimary` | All Headings, Body copy, Label text. |
| `--bgCanvas` | Primary Page Background, Card backgrounds. |

## 4. Acceptance Criteria ✅
- [ ] `LandingPage`: "Start Building" Button uses Primary; Sub-nav uses Secondary; "Tagline" uses Accent.
- [ ] `Dashboard`: Sidebar/Glows use Primary; Borders use Secondary; Positive Trends use Accent.
- [ ] `ProductDetail`: "Add to Cart" uses Primary; Price/Badge uses Accent; Page bg uses `--bgCanvas`.
- [ ] All copy uses `--textPrimary` color property.

## 5. Implementation Strategy 🏗️
- **Phase 1: ProductDetail (Target #1)**: Focus on price tags and badges.
- **Phase 2: Dashboard (Target #2)**: Focus on data visualizations and sidebars.
- **Phase 3: LandingPage (Target #3)**: Focus on hero sections and buttons.

## 6. Edge Cases 🚩
- **Inverted Themes**: If background is dark, ensure `gray.50` doesn't look like a "mistake". (User said `gray.50` is allowed for secondary sections).
- **Hardcoded Icons**: Ensure icons used in buttons (like `LuChevronRight`) inherit the button's text color.

---

**Next:** Generate S3-BUILD.
