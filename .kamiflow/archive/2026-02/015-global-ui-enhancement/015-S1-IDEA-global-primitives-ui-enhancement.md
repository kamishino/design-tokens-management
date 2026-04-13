# 💡 IDEA: Global Primitives UI Enhancement (Accordion & Search)

**ID:** 015
**Type:** IDEA
**Slug:** global-primitives-ui-enhancement
**Status:** APPROVED
**Chosen Option:** Option B (The Studio Experience)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/TokenViewer.tsx` (Target for refactor).
    - `src/components/ui/accordion.tsx` (Installed via snippet).
    - `src/hooks/useGlobalTokens.ts` (Data source).

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI v3.
    - **Layout:** Accordion-based grouping.
    - **Search:** Global filtering logic.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Grouping `scale` + `typography` and `spacing` + `grid` will make the UI more intuitive.
    - **Risk:** Large token sets might still feel overwhelming even with accordions.
    - **Mitigation:** Implement a "Table of Contents" (ToC) outline widget for instant scrolling.

---

## 1. The Vision 👁️

Transform the **Global Primitives** tab into a high-density, organized command center. We will move away from a single massive table to a structured **Accordion system** grouped by design categories. With a **Global Search bar**, designers can find any token instantly across the entire system. To further improve navigation, an **Outline Widget (ToC)** will provide a quick "at-a-glance" view and anchor-link scrolling to specific categories, mimicking the ergonomics of professional design documentation.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified that raw tables are hard to navigate as the system grows. Need for grouping, searching, and quick expansion/collapsing was explicitly requested. The "ToC outline" was added to solve the scrolling fatigue in long lists.
- **Why this approach?** It provides multiple layers of navigation (Search -> Accordion -> ToC) which is the industry best practice for complex data sets like design tokens.

## 3. Core Problem 🚩

- **Information Overload:** 100+ primitive tokens in a single table make it hard to focus.
- **Navigation Friction:** Scrolling through 11+ categories manually is slow.
- **Filtering Absence:** Finding a specific "Emerald" swatch requires manual visual scanning.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Accordion Grouping** | **Must Have** | Group tokens by category (Colors, Typography+Scale, Spacing+Grid, etc.). |
| **Global Search Bar** | **Must Have** | Filter tokens across all categories simultaneously. |
| **Mass Toggles** | **Must Have** | "Expand All" and "Collapse All" buttons for the accordion. |
| **ToC Outline Widget** | **Must Have** | Floating/Sticky side widget for quick category anchoring. |
| **Empty State logic** | **Must Have** | Show "No results" within specific categories if filtered out. |
| **Default Open State** | **Must Have** | Ensure "Colors" category is open by default. |

## 5. Technical Approach 🏗️

1.  **Refactor Grouping:** Update `useGlobalTokens` or create a selector to merge categories:
    - `Typography` + `Scale` -> "Typography & Scaling"
    - `Spacing` + `Grid` -> "Layout & Spacing"
2.  **Search Implementation:** 
    - Use a local `searchTerm` state.
    - Filter the `globalTokens` array before rendering the accordions.
3.  **Accordion UI:** 
    - Use `src/components/ui/accordion.tsx`.
    - Controlled state for `value` (array of open items) to support Expand/Collapse All.
4.  **ToC Widget:**
    - Create a sticky side panel that lists category names.
    - Use standard HTML ID anchors for scrolling.
5.  **Refactor TokenViewer:** Integrate Search bar and the new Accordion structure.

## 6. Success Criteria ✅

- [ ] Typing "blue" hides non-matching tokens and shows "No results" in categories with no blue tokens.
- [ ] Clicking "Expand All" opens every category in the list.
- [ ] Clicking a link in the ToC widget scrolls the page to that specific category.
- [ ] The "Colors" category is open when the app first loads.

## 7. Estimated Timeline ⏳

1.5 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/015-S1-IDEA-global-primitives-ui-enhancement.md` to create detailed specification.
