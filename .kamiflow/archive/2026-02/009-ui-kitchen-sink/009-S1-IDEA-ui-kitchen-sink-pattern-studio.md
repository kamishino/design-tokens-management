# 💡 IDEA: UI Kitchen Sink (The Pattern Studio)

**ID:** 009
**Type:** IDEA
**Slug:** ui-kitchen-sink-pattern-studio
**Status:** APPROVED
**Chosen Option:** Option B (The Pattern Studio)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/playground/FloatingLab.tsx` (Will be used across the preview).
    - `src/hooks/useTokenPlayground.ts` (Handles real-time overrides for the sink).
    - `src/App.tsx` (Main entry to handle view switching).

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI v3 (For building the sink components).
    - **Patterns:** High-fidelity templates (Landing Page, Dashboard).

- **⚠️ Assumptions & Risks:**
    - **Risk:** Building full-page templates can lead to giant files (>300 lines).
    - **Mitigation:** Break down templates into smaller sections (Hero, Features, Nav) in separate files.
    - **Assumption:** All components in the sink will strictly use CSS variables from our SSOT.

---

## 1. The Vision 👁️

Create a **Full-Page Preview Engine** that mimics the experience of professional design tools like Realtime Colors. Users will be able to switch between various "Best Practice" templates (e.g., a SaaS Landing Page or an Admin Dashboard) and see their design tokens applied in a real-world context. This "Kitchen Sink" will be fully integrated with the Floating Lab bar, allowing for an immersive "Live Design" workflow where every color, font, and spacing change is immediately validated on complex UI patterns.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a full-page experience with a dropdown for templates, supporting all component states and real-world contexts. Integration with the current playground is a must.
- **Why Option B?** It directly fulfills the user's vision of a "Studio" environment. While Option A is faster, it lacks the "wow factor" and depth needed to truly verify a multi-layered design system. Option B provides the necessary complexity to test semantic tokens (e.g., how `action.primary` works across different layouts).

## 3. Core Problem 🚩

- **Abstract Verification:** Seeing a color swatch is not the same as seeing that color on a CTA button next to a heading.
- **Context Blindness:** A design system might look good in isolation but fail when applied to a dense data dashboard or a content-heavy blog.
- **Feedback Loop:** Designers need to see "the big picture" while fine-tuning "the small details" (tokens).

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Full-Page Mode** | **Must Have** | A dedicated view state that hides the management tabs and shows the sink. |
| **Template Dropdown** | **Must Have** | UI to switch between "Landing Page", "Dashboard", and "Blog". |
| **SaaS Landing Template**| **Must Have** | Hero, Features, Pricing, and Footer sections using tokens. |
| **Admin Dashboard Template**| **Must Have** | Sidebar, Header, Stats Cards, and Data Table using tokens. |
| **States & Variants** | **Must Have** | Show components in Default, Hover, Active, and Disabled states. |
| **Global Floating Bar** | **Must Have** | Ensure the Floating Lab works seamlessly in the Kitchen Sink view. |

## 5. Technical Approach 🏗️

1.  **Architecture:** Create `src/components/kitchen-sink/` with a modular structure (sections/ components/).
2.  **View Management:** Update `App.tsx` to toggle between `Explorer` (Management) and `Studio` (Kitchen Sink) views.
3.  **Template Engine:** Implement a `KitchenSink` container that renders the selected template.
4.  **Component Design:** Build Chakra-based sections that map 1:1 to our token names (e.g., `bg={var(--brandPrimary)}`).
5.  **Refactor:** Ensure `useTokenLoader` and `useTokenPlayground` are active in both views to maintain state during switching.

## 6. Success Criteria ✅

- [ ] Users can toggle between the "Management Dashboard" and "Full-page Sink".
- [ ] Switching templates via the dropdown updates the entire layout instantly.
- [ ] Changing a color in the Floating Bar updates the buttons and headings in the Sink.
- [ ] All components in the Sink correctly reflect Hover and Active states using semantic tokens.

## 7. Estimated Timeline ⏳

3 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/009-S1-IDEA-ui-kitchen-sink-pattern-studio.md` to create detailed specification.
