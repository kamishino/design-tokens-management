# 💡 IDEA: Multi-Role Typography Studio

**ID:** 099
**Type:** IDEA
**Slug:** multi-role-typography
**Status:** APPROVED
**Chosen Option:** Option B (The Typography Dashboard)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/FloatingLab.tsx`
- `src/components/playground/panels/FontExplorer.tsx`
- `src/components/studio/templates/LandingPage.tsx`
- `src/components/studio/templates/Dashboard.tsx`
- `src/components/studio/templates/ProductDetail.tsx`

✅ Functions Verified: 
- `FloatingLab`: Currently only handles `--fontFamilyBase`.
- `FontExplorer`: Currently handles a single `currentFamily` selection.
- Templates: Currently use `var(--fontFamilyBase)` for all typography.

⚠️ Assumptions Made: 
- Moving to a 3-tier system (`Heading`, `Body`, `Code`) provides enough design flexibility for all Studio examples.
- Forcing "Monospace" for the Code role is a non-negotiable UX shortcut.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Upgrade the Design Studio from a single-font previewer to a professional **"Typography Hierachy"** environment. Designers will be able to select distinct typefaces for **Headings**, **Body Text**, and **Code Blocks** using a unified, tabbed interface. The examples across the Studio (Landing Page, Dashboard, Product Detail) will be updated to reflect this hierarchy, allowing for true "Visual Pairing" validation in real-time.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Designers rarely use a single font for an entire project. A professional design system needs at least a pairing of a Heading font and a Body font, plus a Monospace font for technical data. The current "one font fits all" approach limits the realism of the Studio templates.
- **Why this option?** Option B provides a "Dashboard" feel. By showing a summary of all three choices in the main Floating Bar, the user stays aware of the full system state. The tabbed explorer keeps the UI clean while providing deep controls.

## 3. Core Problem 🚩

- Single `--fontFamilyBase` variable is insufficient for multi-layered designs.
- No way to test font pairings (e.g., Serif headings with Sans body).
- Studio templates look "flat" because they don't distinguish between typography roles.
- Selection process for "Code" fonts is tedious without automatic monospace filtering.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **3-Role State** | Must Have | Manage `--fontFamilyHeading`, `--fontFamilyBody`, and `--fontFamilyCode`. |
| **Role Tabs** | Must Have | Tabs in `FontExplorer` to switch between Heading, Body, and Code roles. |
| **Summary Trigger** | Must Have | Floating Bar button shows current selection (e.g., "Inter + Roboto + Mono"). |
| **Auto-Mono Filter** | Must Have | Force `monospace` category when editing the "Code" role. |
| **Template Migration** | Must Have | Update all 3 examples to use the new 3-tier font variables. |

## 5. Technical Approach 🏗️

- **Variable Refactor**:
    - Update `FloatingLab` to manage the three new variables in its `overrides` state.
    - Implement a `getFontSummary()` helper for the trigger button.
- **Explorer Refactor**:
    - Add an internal `activeRole` state to `FontExplorer`.
    - Render a Tab bar at the top of the explorer.
    - Logic: If `activeRole === 'code'`, override `selectedCategory` to `monospace` and disable other category buttons (or visually lock them).
- **Studio Instrumentation**:
    - Search and replace `var(--fontFamilyBase)` in templates with the appropriate role variable based on the component type.

## 6. Success Criteria ✅

- [ ] Floating Bar shows names of all 3 active fonts.
- [ ] Selecting a font in the "Heading" tab updates only the headings in the templates.
- [ ] "Code" tab in explorer defaults to Monospace fonts.
- [ ] All 3 Studio examples clearly use different fonts for their respective roles.

## 7. Estimated Timeline ⏳

- 1.5 hours (State logic + Template refactor).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/099-S1-IDEA-multi-role-typography.md` to create detailed specification.
