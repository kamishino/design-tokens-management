# 💡 IDEA: Pro Floating Lab & Persistent History

**ID:** 010
**Type:** IDEA
**Slug:** pro-floating-lab-persistent-history
**Status:** APPROVED
**Chosen Option:** Option C (The Design Architect)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/playground/FloatingLab.tsx` (Core target for UI overhaul).
    - `tokens/global/base/colors.json` (Source for base swatches).
    - `tokens/global/base/scale.json` (Source for type scales).
    - `src/hooks/useTokenPlayground.ts` (Target for Undo/Redo logic).

- **✅ Tech Stack Confirmation:**
    - **Persistence:** Browser `localStorage`.
    - **UI:** Chakra UI v3 + custom CSS for Figma-like panels.
    - **Data:** JSON-based swatches and scales.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Storing large token history in `localStorage` could hit size limits.
    - **Mitigation:** Limit history to 50 states and only store changed tokens.
    - **Assumption:** Users want "Perceptual Uniformity" (Oklch) as the primary mode but still need HEX for reference.

---

## 1. The Vision 👁️

Elevate the **Floating Lab** into a high-fidelity **Design Control Center**. We are building an interface that bridges the gap between a design tool (like Figma) and a live application. By introducing a persistent Undo/Redo system, a searchable Swatch Library derived from Global Base tokens, and real-time Typography Scale selection, we empower designers to architect their systems with professional precision and confidence.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Current UI lacks depth (missing 4/5 semantic colors, swatches, and history). User specifically requested a Figma-like experience for swatch searching and a robust Undo/Redo system. Type scales need to be accessible from the bar for instant hierarchy testing.
- **Why Option C?** It provides the most intelligent workflow. Designers don't just want sliders; they want to see relationships between tokens (Semantic -> Base) and have the safety net of a persistent history timeline.

## 3. Core Problem 🚩

- **Information Blindness:** Essential tokens (Secondary, Text, BG) are currently hidden from the playground.
- **Lack of Safety:** One accidental slider move can ruin a perfect color configuration with no way to go back.
- **Disconnected Levels:** No visual bridge between "Semantic Aliases" and the "Global Base" swatches they point to.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **5-Channel Controller** | **Must Have** | Triggers for Primary, Secondary, Accent, Text, and Background. |
| **Swatch Search Lab** | **Must Have** | Panel to search and pick from `Global > Base` colors (Figma Tokens Studio style). |
| **Persistent History** | **Must Have** | Undo/Redo buttons with `localStorage` persistence. |
| **Type Scale Selector** | **Must Have** | Dropdown to apply scales from `scale.json` (e.g., Phi, Golden). |
| **HEX/Contrast Overlay**| **Must Have** | Display HEX and Contrast Ratings directly on color preview cards. |
| **Smart Suggestions** | **Should Have** | Suggest Base swatches based on contrast goals. |

## 5. Technical Approach 🏗️

1.  **State Management Refactor:**
    - Update `useTokenPlayground.ts` to include a `history` stack and `currentIndex`.
    - Implement `saveToLocalStorage` on every "Apply" or major change.
2.  **UI Overhaul (`FloatingLab.tsx`):**
    - Create a "Semantic Strip" with 5 color circles.
    - Implement a "Studio Header" within the popovers for searching.
3.  **Data Integration:**
    - Parse `tokens/global/base/colors.json` to feed the Swatch Searcher.
    - Parse `tokens/global/base/scale.json` to feed the Type Scale dropdown.
4.  **Interaction Design:**
    - Use `Ctrl+Z` / `Ctrl+Y` keyboard shortcuts for Undo/Redo.
    - Ensure the Spacing slider is labeled clearly as "Step 4px".

## 6. Success Criteria ✅

- [ ] Users can navigate through 20+ history states across browser refreshes.
- [ ] Searching "blue" in the Swatch Lab shows all blue shades from Global Base.
- [ ] Switching to "Golden Ratio" scale instantly updates the Typography spec sheet.
- [ ] All 5 semantic channels correctly update the UI components in the Studio view.

## 7. Estimated Timeline ⏳

2 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/010-S1-IDEA-pro-floating-lab-persistent-history.md` to create detailed specification.
