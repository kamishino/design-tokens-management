# 🔨 BUILD: Live Reference Swatch & Inspector

**ID:** 069
**Type:** BUILD
**Slug:** live-reference-swatch
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Logic & Utils
- [ ] **Task 1.1:** Update `src/utils/token-graph.ts` (or create local helper).
  - **Action:** Implement `getPrioritizedTokenMap(tokens, targetPath)`.
  - **Logic:** Sort tokens so that Project/Client versions overwrite Global versions in the Map.
- [ ] **Task 1.2:** Refactor `resolveTerminalValue` to handle edge cases where a reference might resolve to an invalid color string.

### Phase 2: Modal Integration
- [ ] **Task 2.1:** Update `src/components/explorer/TokenEditModal.tsx`.
  - **Action:** Add `import { parse, formatHex } from "culori"` and `import { extractReferences, resolveTerminalValue }`.
  - **Action:** Implement the `resolutionResult` useMemo.
- [ ] **Task 2.2:** Update Swatch Rendering.
  - **Action:** Conditionally show the swatch `Box` based on `result.isValid`.
  - **Action:** Set `bg={result.value}`.

### Phase 3: Status UI
- [ ] **Task 3.1:** Implement dynamic Helper Text.
  - **Action:** Add `<Field.HelperText color={...}>` below the Value input group.
  - **Logic:** Switch message based on `result.status`.

### Phase 4: Validation
- [ ] **Task 4.1:** Verify Hierarchy.
  - **Check:** Create a Client override for a color and ensure the Modal swatch reflects the Client version, not the Global one.
- [ ] **Task 4.2:** Verify Error Fallback.
  - **Check:** Type an invalid reference name and ensure the swatch disappears and the red error text appears.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** `resolveTerminalValue` is already used by `enrichTokensWithLineage`. Modifying it is safe as long as we maintain the recursive signature.
- **Anchor Point:** `TokenEditModal.tsx:165` - Swatch rendering block.
- **Dependency:** `culori` is already in `package.json`.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `069-S1-IDEA-live-reference-swatch.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` with active Action.
- **Commit:** "feat: implement live hierarchy-aware color resolution in token editor"

---

**Lock 3 Applied:** Checked utility file `token-graph.ts` for existing logic. Verified that adding hierarchy awareness to the modal's internal map is the least disruptive path.
