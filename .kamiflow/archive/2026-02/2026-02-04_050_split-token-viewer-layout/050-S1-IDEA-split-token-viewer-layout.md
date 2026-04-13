# 💡 IDEA: Split Token Viewer Layout

**ID:** 050
**Type:** IDEA
**Slug:** split-token-viewer-layout
**Status:** APPROVED
**Chosen Option:** Option B (The Master Accordion)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: The main orchestrator where `displayCategories` is rendered.
- `src/utils/token-grouping.ts`: Current grouping logic provides a flat list of `FileCategory`.
- `src/components/explorer/CategoryAccordion.tsx`: Handles the rendering of token categories.

✅ **Functions Verified:**
- `groupTokensByFile`: Confirmed it uses `sourceFile` which can be used to distinguish between Base and Alias/Project tokens.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Redesign the Token Viewer to provide a clear distinction between "Foundation" (Base Primitives) and "Application" (Semantic Aliases & Overrides). By implementing a dual-accordion master structure, we prioritize high-value semantic tokens while allowing deep dives into massive global primitive sets without overwhelming the interface.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Global base tokens are high-volume and rarely change, yet they consume the most screen real estate. Aliases and Overrides are the "active" tokens designers work with but currently get buried under the base tokens.
- **Why this option?** Option B utilizes a "Master Accordion" pattern that is both space-efficient and intuitive. It allows users to keep both sections open for side-by-side comparison or collapse the Foundation group to focus entirely on project-specific overrides.

## 3. Core Problem 🚩

- **Visual Clutter:** Global base tokens (Colors, Spacing, etc.) dominate the scroll area.
- **Lost Focus:** Semantic aliases like `text.primary` are hard to find because they are mixed into a long list of categories.
- **Navigation Inefficiency:** Users have to scroll past hundreds of base tokens to reach project-level overrides.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Dual Master Groups** | Must Have | Split viewer into "Semantic & Overrides" and "Foundation" |
| **Logic Classification** | Must Have | Map `global/alias/*` and projects to Semantic; `global/base/*` to Foundation |
| **Semantic Priority** | Must Have | Render the Semantic group at the top of the list |
| **Independent Toggles** | Must Have | Allow expanding/collapsing both master groups independently |
| **Visual Badges** | Should Have | Distinguish groups using color-coded badges (e.g. Purple for Semantic, Blue for Foundation) |

## 5. Technical Approach 🏗️

- **Data Partitioning:** In `TokenViewer.tsx`, filter `displayCategories` into two separate arrays: `semanticCats` and `primitiveCats`.
- **Classification Logic:** Use the `id` or `sourceFile` property to detect the source (e.g. `isBase = path.includes('base')`).
- **Layout Update:** Introduce a parent `AccordionRoot` in `TokenViewer` with two fixed items representing the two groups.
- **Persistence:** Save the expanded/collapsed state of these master groups to `localStorage`.

## 6. Success Criteria ✅

- [ ] Users see two distinct sections: "Semantic & Overrides" and "Primitive Foundation".
- [ ] Clicking a project in the sidebar populates the "Semantic" group first.
- [ ] Users can collapse the entire "Foundation" section with a single click.
- [ ] Both sections can be open simultaneously for comparison.

## 7. Estimated Timeline ⏳

- 1 Day (UI logic and layout refactoring).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/050-S1-IDEA-split-token-viewer-layout.md` to define the partitioning logic.
