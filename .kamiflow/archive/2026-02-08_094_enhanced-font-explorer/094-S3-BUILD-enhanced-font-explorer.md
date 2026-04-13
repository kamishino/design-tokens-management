# 🔨 BUILD: Enhanced Typography Gallery

**ID:** 094
**Type:** BUILD
**Slug:** enhanced-font-explorer
**Status:** DRAFT
**Parent SPEC:** [094-S2-SPEC-enhanced-font-explorer.md](./094-S2-SPEC-enhanced-font-explorer.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target File:** `src/components/playground/panels/FontExplorer.tsx`
- **Dependencies:** `src/data/google-fonts.json` (Source data).
- **Current State:** Single vertical `VStack` list with 2 inputs (Search, Preview). No categories or history.

## 2. Task List 📋

### Phase 1: Logic & Persistence
- [ ] **Task 1.1: Recent Fonts Logic.** Implement `useEffect` to load/save `kami_recent_fonts` from `localStorage`.
- [ ] **Task 1.2: Selection Wrapper.** Create a `handleSelect` function that calls `onSelect` and updates the recent fonts array.
- [ ] **Task 1.3: Enhanced Filter.** Update `useMemo` to filter by both `search` and `category`.

### Phase 2: UI Overhaul
- [ ] **Task 2.1: SimpleGrid Implementation.** Change the main list from `VStack` to `SimpleGrid` (columns=2).
- [ ] **Task 2.2: Category Tabs.** Add a scrollable `HStack` of category buttons below the search input.
- [ ] **Task 2.3: Recent Fonts Row.** Add a "Recent" section at the top of the list area.
- [ ] **Task 2.4: Card Refinement.** Enhance the font box styling (shadow on hover, better typography hierarchy).

### Phase 3: Validation
- [ ] **Task 3.1: Visual Check.** Test category switching.
- [ ] **Task 3.2: Persistence Check.** Refresh page and verify "Recent" fonts remain.
- [ ] **Task 3.3: Tests.** Run `npm test`.

## 3. Detailed Execution Steps

### Step 1.1: Recent Fonts Logic
```typescript
const [recentFonts, setRecentFonts] = useState<string[]>(() => {
  const saved = localStorage.getItem('kami_recent_fonts');
  return saved ? JSON.parse(saved) : [];
});

const handleSelect = (family: string) => {
  onSelect(family);
  setRecentFonts(prev => {
    const next = [family, ...prev.filter(f => f !== family)].slice(0, 5);
    localStorage.setItem('kami_recent_fonts', JSON.stringify(next));
    return next;
  });
};
```

---

**Next:** Implementation (Pending user input).
