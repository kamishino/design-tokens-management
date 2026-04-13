# 💡 IDEA: Global Primitives Explorer

**ID:** 014
**Type:** IDEA
**Slug:** global-primitives-explorer
**Status:** APPROVED
**Chosen Option:** Option B (The Integrated Architect)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `tokens/global/base/`: Contains 11 JSON files (colors, spacing, typography, grid, etc.).
    - `src/components/TokenViewer.tsx`: Target for the new "Global Primitives" tab.
    - `src/components/playground/FloatingLab.tsx`: Target for the Reference Linkage feature.
    - `src/utils/token-parser.ts`: Existing logic can be reused to flatten these JSONs.

- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3 Tables.
    - **Logic:** Dynamic fetching of base JSON files.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** The user wants to see *all* base tokens, not just colors.
    - **Risk:** Large number of tokens (11 files) might clutter the UI if not categorized properly within the tab. Mitigation: Use sub-tabs or a select menu within the Global tab.

---

## 1. The Vision 👁️

Bridge the gap between "Abstract Primitives" and "Applied UI". We will transform the Explorer into a comprehensive **Global Token Browser**, replacing hardcoded swatches with a dynamic engine that crawls all base tokens. Designers will gain full visibility into the atomic foundations of their system, while the Floating Lab will act as an intelligent bridge, showing exactly which base swatch each semantic alias is currently referencing.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a dedicated "Global Primitives" tab with a table-based view. Reference linkage in the Floating Bar is essential for understanding the alias-to-base relationship. Automation is requested to move away from static `defaultColors`.
- **Why Option B?** It integrates documentation-level detail directly into the interactive Explorer. This creates a powerful feedback loop where designers can see the base value, the applied semantic value, and the visual result all in one session.

## 3. Core Problem 🚩

- **Invisible Foundations:** Currently, users can't see the full range of Global Base tokens without switching to the Docs site.
- **Disconnected Aliases:** There's no visual feedback showing that `brand.primary` is actually pointing to `blue.500`.
- **High Maintenance:** `defaultColors` must be manually updated whenever tokens change.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Dynamic Base Loading** | **Must Have** | Crawl all files in `tokens/global/base/` and flatten them. |
| **Global Primitives Tab** | **Must Have** | New tab in `TokenViewer` showing a master table of all base tokens. |
| **Reference Resolver** | **Must Have** | Logic to detect if a semantic token value matches a base token value. |
| **Linkage UI** | **Must Have** | Display the "Referenced From" swatch in the Floating Bar color picker. |
| **Categorized Table** | **Should Have** | Group the Global Table by file name (e.g., Colors, Spacing). |

## 5. Technical Approach 🏗️

1.  **Refactor `TokenViewer`:**
    - Add `Global Primitives` as the first tab.
    - Implement an effect to fetch and aggregate all JSONs from `tokens/global/base/`.
2.  **Table Implementation:**
    - Reuse/Refactor `TokenTable` from Task 013 or build a specialized version for the Explorer.
3.  **Linkage Engine:**
    - Implement `findReference(hexValue, baseSwatches)` utility.
    - When a color is selected in `FloatingLab`, scan base swatches for a match and display the token ID (e.g., `blue.500`).
4.  **UI Sync:** Ensure the "Reset" button also clears the dynamic base cache if needed (usually just a refresh).

## 6. Success Criteria ✅

- [ ] "Global Primitives" tab displays a complete table of all 11+ base token files.
- [ ] Hardcoded `defaultColors` are removed from the source code.
- [ ] Clicking a color in the Floating Bar shows a "Points to: [id]" badge if it matches a base swatch.
- [ ] The app remains performant while loading multiple JSON files.

## 7. Estimated Timeline ⏳

1.5 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/014-S1-IDEA-global-primitives-explorer.md` to create detailed specification.
