# 📋 SPEC: Enhanced Typography Gallery

**ID:** 094
**Type:** SPEC
**Slug:** enhanced-font-explorer
**Status:** DRAFT
**Parent IDEA:** [094-S1-IDEA-enhanced-font-explorer.md](./094-S1-IDEA-enhanced-font-explorer.md)

---

## 1. Objective 🎯
Refactor the Font Explorer from a simple list into a visual Typography Gallery with category filtering, recent font tracking, and a visual grid layout.

## 2. User Stories 👤
- **As a Designer**, I want to browse fonts by category (e.g., Sans Serif, Monospace) so I can quickly find the right vibe for my project.
- **As a User**, I want to see my recently used fonts at the top so I can easily switch between my favorites.
- **As a Designer**, I want to see font previews in a grid so I can compare multiple typefaces visually without scrolling a long list.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Recent Fonts Store (LocalStorage)
- **Key:** `kami_recent_fonts`
- **Schema:** `string[]` (Array of font family names).
- **Limit:** Max 5 entries.

### 3.2 Category Mappings
Mapping internal JSON categories to user-friendly labels:
- `sans-serif` -> "Sans"
- `serif` -> "Serif"
- `monospace` -> "Mono"
- `display` -> "Display"
- `handwriting` -> "Script"

### 3.3 Component State
```typescript
interface ExplorerState {
  search: string;
  category: string | 'all';
  recentFonts: string[];
  previewText: string;
}
```

## 4. Acceptance Criteria ✅
- [ ] Grid layout displaying at least 2 columns of font cards.
- [ ] "Recent" row appears only if fonts have been selected.
- [ ] Clicking a font card updates the `currentFamily` and moves that font to the front of "Recent".
- [ ] Category tabs (All, Sans, Serif, Mono) correctly filter the grid.
- [ ] Search input works in combination with category filters.

## 5. Implementation Strategy 🏗️
- **Phase 1: State & Logic**: Implement the `recentFonts` persistence and the combined filtering logic (`useMemo`).
- **Phase 2: Visual Layout**: Replace `VStack` list with `SimpleGrid`. Create `FontCard` and `RecentFontTag` components.
- **Phase 3: Filters**: Add the category tab bar using Chakra `HStack` and `Button` (ghost variant).

## 6. Edge Cases 🚩
- **Empty Recents**: The "Recent" section should be completely hidden if the array is empty.
- **Font Loading**: Ensure `loadGoogleFont` is called both on hover (preview) and on click (select).
- **Duplicate Recents**: Ensure the front of the array is updated if a previously "recent" font is clicked again.

---

**Next:** Generate S3-BUILD.
