# 🔨 BUILD: Reference Swatch Restoration

**ID:** 075
**Type:** BUILD
**Slug:** reference-swatch-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Logic Refactor
- [ ] **Task 1.1:** Update `src/utils/token-graph.ts`.
  - **Action:** Refactor `enrichTokensWithLineage` to build both `idMap` and `nameMap`.
  - **Action:** Implement hierarchical sorting for the `nameMap` (Global Base < Alias < Client).
  - **Action:** Update `resolveTerminalValue` to search by `tokenName` in the provided map.

### Phase 2: Resolver Alignment
- [ ] **Task 2.1:** Standardize `resolveTerminalValue`.
  - **Action:** Update the function to handle recursion by looking up the first reference name in the `nameMap`.
  - **Logic:** `const parent = nameMap.get(firstRefName)`.

### Phase 3: Validation
- [ ] **Task 3.1:** Functional Check.
  - **Check:** Verify `Global > Alias > Colors.json` in the UI.
  - **Expectation:** Every row should have a visible color swatch.
- [ ] **Task 3.2:** Build Check.
  - **Action:** Run `npm run build`.
- [ ] **Task 3.3:** Test Suite.
  - **Action:** Run `npm test` to ensure graph relationships (dependents) are still calculated correctly.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** My previous fix (Task 063) introduced composite IDs to solve React key collisions. This Task (075) fixes the side-effect of that change (broken references) without reverting the ID standard.
- **Anchor Point:** `token-graph.ts:10` - `enrichTokensWithLineage` function start.
- **Side Effect:** Improved resolution will also fix the `Terminal Root Value` displayed in the Inspector Overlay.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `075-S1-IDEA-reference-swatch-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` active Action.
- **Commit:** "fix: implement name-aware token resolution for reference swatches"

---

**Lock 3 Applied:** Checked for dependencies on `resolveTerminalValue`. Verified that the `idMap` is still necessary for the `dependents` logic.
