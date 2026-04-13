# 💡 IDEA: Premium Header Refinement & Global Control Center

**ID:** 022
**Type:** IDEA
**Slug:** premium-header-refinement
**Status:** APPROVED
**Chosen Option:** Option B (The Integrated Command Center)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/TokenViewer.tsx`: Main target for header refactor and search migration.
    - `src/components/explorer/CategoryAccordion.tsx`: Consumer of the `searchTerm`.
- **✅ Component Mapping:**
    - `SelectRoot` will now be paired with an inline `Text` label.
    - `Input` (Search) will be wrapped in an `InputGroup` and placed centrally in the header.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Moving the search bar to the header might make the header too crowded if the screen width is small.
    - **Mitigation:** Use flexible widths and hide/collapse certain elements on smaller viewports.

---

## 1. The Vision 👁️

Transform the application header into a **Unified Command Center**. We will consolidate all global controls—Identity, Project Selection, System Search, and Environment Settings—into a single, perfectly balanced, glassmorphic bar. By moving the Search bar into the header and aligning the Project Selector inline, we achieve a stable vertical rhythm and ensure that critical discovery tools are omnipresent across all visualizer tabs.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current header has "layout jitter" due to mismatched vertical heights (nested labels vs. centered buttons). Project selection is taking too much vertical space.
- **Why this approach?** It follows professional SaaS dashboard patterns where the top bar handles "Context" (Project) and "Discovery" (Search) while leaving the body strictly for content.

## 3. Core Problem 🚩

- **Vertical Imbalance:** "Target Project" label forces a double-line height, pushing other centered elements out of alignment.
- **Discovery Fragmentation:** Search is currently tied to the "Global" tab, making it unavailable when viewing Typography or Layout.
- **Visual Noise:** Mismatched gaps and lack of a clear functional sequence from left to right.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Single-Line Header** | **Must Have** | All elements perfectly vertically centered (`align="center"`). |
| **Inline Project Target**| **Must Have** | `Target: [Select v]` on a single horizontal line. |
| **Header-Level Search** | **Must Have** | Move the Global Search input to the center of the sticky header. |
| **Logical Sequence** | **Must Have** | Order: [Title] -> [Target] -> [Search] -> [Studio] -> [Utils]. |
| **Omnipresent Filter** | **Should Have** | Search filters tokens across ALL tabs if applicable. |

## 5. Technical Approach 🏗️

1.  **State Elevation:** Ensure `searchTerm` remains in `TokenViewer` but its UI is moved from the `Tabs.Content` to the sticky header `Box`.
2.  **Layout Refactor:**
    - Use a single `HStack` for the entire header content.
    - Use `Box` with `flex={1}` or `Spacer` to create the desired grouping.
    - Align `Project Target` label and select inside a nested `HStack`.
3.  **Visual Polish:**
    - Set a specific width for the search bar (e.g., `maxW="400px"`) to prevent it from squashing other elements.
    - Standardize gaps (`gap={6}` for main groups, `gap={2}` for related actions).

## 6. Success Criteria ✅

- [ ] Header height is constant and minimal (approx 64-72px).
- [ ] Typing in the header search bar filters the Accordion list in the Global tab.
- [ ] No vertical stacking of labels and inputs in the header.
- [ ] The "Open Studio" button is grouped with Reset and Settings on the right.

## 7. Estimated Timeline ⏳

0.5 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/022-S1-IDEA-premium-header-refinement.md` to create detailed specification.
