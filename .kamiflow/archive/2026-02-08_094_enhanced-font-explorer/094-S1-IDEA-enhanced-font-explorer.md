# 💡 IDEA: Enhanced Typography Gallery

**ID:** 094
**Type:** IDEA
**Slug:** enhanced-font-explorer
**Status:** APPROVED
**Chosen Option:** Option B (The Typography Gallery)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/FontExplorer.tsx` (Current list-based implementation).
- `src/data/google-fonts.json` (Source of font metadata).

✅ Functions Verified: 
- `loadGoogleFont`: Correcty injects font links into the DOM head.
- `filteredFonts`: Simple search logic can be extended for categories.

⚠️ Assumptions Made: 
- The `google-fonts.json` includes `category` and `variants` fields to support robust filtering and sorting.
- Designers prefer a visual grid over a dense list for discovery.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Upgrade the Font Explorer into a high-fidelity **"Typography Gallery"**. Instead of a plain list, designers will browse fonts via a visual grid of cards, making it easy to see character shapes at a glance. The experience will be personalized with a "Recent Fonts" row at the top and structured with category filters (Sans, Serif, etc.) and popularity-based sorting.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current vertical list is functional but inefficient for discovery. Designers typically think in terms of categories (e.g., "I need a monospace font") and frequently switch between a small set of "favorites" during a tuning session. 
- **Why this option?** Option B provides the best balance of visual discovery (Grid) and workflow speed (Recents). It mimics professional design tools without requiring the complexity of a full character map or variable font controls.

## 3. Core Problem 🚩

- List-based UI is slow for browsing >500 fonts.
- No way to filter by typeface category (Monospace, Display, etc.).
- No memory of previously used fonts (Recents).
- No sorting by popularity/standard usage.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Grid/Card Layout** | Must Have | Display fonts in a visual grid with large previews. |
| **Recent Fonts Row** | Must Have | Persistent row at the top for the last 5 fonts used. |
| **Category Filter** | Must Have | Tabs or dropdown for Sans, Serif, Mono, Display, etc. |
| **Popularity Sort** | Should Have | Sort standard/popular fonts to the top by default. |
| **Search Sync** | Must Have | Ensure search works across category filters. |

## 5. Technical Approach 🏗️

- **Refactor Layout:** Transition from `VStack` to `SimpleGrid` for the font list.
- **State Management:**
    - Use `localStorage` to persist a `kami_recent_fonts` string array.
    - Add `selectedCategory` state.
- **Enhanced Filtering:** Update the `useMemo` filter to intersect `searchTerm` with `selectedCategory`.
- **UI Components:**
    - Create a `FontCard` sub-component for consistent styling.
    - Add a `HStack` for category tabs.

## 6. Success Criteria ✅

- [ ] Visual grid layout is active and responsive.
- [ ] Clicking a font adds it to the "Recents" row and persists after page reload.
- [ ] Filtering by "Monospace" shows only mono fonts.
- [ ] No performance lag when switching categories.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/094-S1-IDEA-enhanced-font-explorer.md` to create detailed specification.
