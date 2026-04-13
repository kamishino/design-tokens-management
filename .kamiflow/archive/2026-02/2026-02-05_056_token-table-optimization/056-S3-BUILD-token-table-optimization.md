# 🔨 BUILD: Token Table Optimization (Data Grid)

**ID:** 056
**Type:** BUILD
**Slug:** token-table-optimization
**Status:** READY

---

## 1. Task List 📋

### Phase 1: State & Sorting Foundation
- [ ] **Task 1.1:** Add `SortConfig` state to `TokenTable`.
  - **Anchor:** Top of component.
  - **Defaults:** `{ key: 'name', direction: 'asc' }`.
- [ ] **Task 1.2:** Implement `sortedTokens` useMemo.
  - **Logic:** Handle string, number, and JSON-serialized comparisons.

### Phase 2: Header Refinement
- [ ] **Task 2.1:** Update `<Table.Header>`.
  - **Columns:** Identity (30%), Value & Ref (25%), Lineage (20%), Source (10%), Usage (15%).
  - **Action:** Add `onClick` handlers and `LuArrowUpDown` icons for sortable keys.

### Phase 3: Row & Cell Optimization
- [ ] **Task 3.1:** Merge Swatch and Name.
  - **Layout:** `HStack` containing color box and name text.
- [ ] **Task 3.2:** Update Value Column.
  - **Layout:** `VStack` showing terminal value (primary) and `{rawValue}` (secondary) in monospaced font.
- [ ] **Task 3.3:** Lineage & Usage cleanup.
  - **Action:** Ensure chips and copy buttons fit within assigned percentages.

### Phase 4: Polish & Validation
- [ ] **Task 4.1:** Enforce `tableLayout="fixed"`.
  - **Check:** No layout shift on different data sets.
- [ ] **Task 4.2:** TDD/Verify.
  - **Check:** Sorting works for both Global and Client tokens.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `TokenTable` is used in `TokenViewer.tsx`.
- **Anchor Point:** `TokenTable.tsx:28` - `Table.Root` config.
- **Anchor Point:** `TokenTable.tsx:64` - Current Swatch logic.
- **Dependency:** `TokenDoc` interface from `src/utils/token-parser.ts`.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `056-S1-IDEA-token-table-optimization.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "refactor(ui): optimize TokenTable into high-density interactive data grid"

---

**Lock 3 Applied:** Search confirmed current `Table` implementation details. Anchor points identified.
