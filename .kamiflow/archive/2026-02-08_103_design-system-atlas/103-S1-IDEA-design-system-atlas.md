# 💡 IDEA: Design System Atlas (Style Auditor)

**ID:** 103
**Type:** IDEA
**Slug:** design-system-atlas
**Status:** APPROVED
**Chosen Option:** Option B (The Interactive Atlas)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/studio/templates/` (Target directory confirmed)
- `src/components/studio/StudioView.tsx` (Target for integration)
- `src/components/studio/templates/shared/mock-data.ts` (Mock data source)

✅ Functions Verified: 
- `generateStudioMockData`: Returns `StudioMockData` which can be used for the Atlas.
- `StudioView`: Uses a `template` state to switch between layouts.

⚠️ Assumptions Made: 
- The user wants a high-density "Stress Test" view.
- We will use CSS variables like `var(--fontSizeScaleX)`, `var(--brandPrimary)`, `var(--radiusX)`, and `var(--shadowX)` to ensure total reactivity to the Floating Bar.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the Design Studio entry point into a comprehensive **"Design System Atlas"**. This single-page, long-scrolling template acts as a living style guide and auditor. It visualizes the entire design token hierarchy—from foundations like the Type Scale ladder and semantic color swatches to interactive components like buttons and form inputs. This ensures that every tweak in the Floating Bar is immediately validated across the entire system's complexity.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** While templates like "Landing Page" are great for context, they don't show the "Edge Cases" of the tokens. A Kitchen Sink is required to see the absolute min/max of the Type Scale and the relationship between diverse components (e.g., how a primary button looks next to an input).
- **Why this option?** Option B provides a structured, sectioned layout that covers the most critical parts of a design system (Foundations + Components) without the overwhelming complexity of a full state matrix.

## 3. Core Problem 🚩

- No single view to audit all font sizes in the Type Scale.
- Hard to judge color harmony across different component types.
- Missing a "Stress Test" for border radius and shadows.
- No "Dashboard" view showing the design system's health at a glance.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Type Scale Ladder** | Must Have | Visualize Aa from Step -1 to Step 7 using `var(--fontSizeScaleX)`. |
| **Color Dashboard** | Must Have | Swatches for all 5 semantic channels with WCAG/APCA ratings. |
| **Component Playground** | Must Have | Buttons, Inputs, and Badges in various states. |
| **Visual Hierarchy** | Must Have | H1-H4 headings paired with Body text blocks. |
| **Sticky Navigation** | Should Have | Local ToC to jump between Foundations and Components. |

## 5. Technical Approach 🏗️

- **Template Creation:** Create `src/components/studio/templates/StyleAtlas.tsx`.
- **Integration:**
    - Update `StudioView.tsx` to include the "Atlas" option.
    - Set `atlas` as the default `template` state.
- **Styling:** Use raw Chakra primitives and CSS variables to ensure 100% reactivity to the `FloatingLab` overrides.

## 6. Success Criteria ✅

- [ ] "Atlas" is the default view when entering the Studio.
- [ ] Every step of the Type Scale is visible and reactive.
- [ ] Colors, Buttons, and Inputs are rendered in a single scrollable page.
- [ ] Inspect Mode works correctly on the new sections.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/103-S1-IDEA-design-system-atlas.md` to create detailed specification.
