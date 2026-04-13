# 🔨 BUILD: State-Based Hover Reliability Fix

**ID:** 082
**Type:** BUILD
**Slug:** state-based-hover-fix
**Status:** READY

---

## 1. Task List 📋

### Phase 1: State Management
- [ ] **Task 1.1:** Update `src/components/explorer/FileTreeNode.tsx`.
  - **Action:** Add `useState` hook for `isHovered`.
  - **Action:** Add `onMouseEnter` and `onMouseLeave` handlers to the root `HStack`.

### Phase 2: Style Refactor
- [ ] **Task 2.1:** Update `bg` logic.
  - **Action:** Set `bg={isActive ? "blue.50" : (isHovered ? "gray.50" : "transparent")}`.
  - **Action:** Remove any existing `_hover` object from the container.
- [ ] **Task 2.2:** Update Action Menu Visibility.
  - **Action:** Change `opacity` to `isHovered ? 1 : 0`.
  - **Action:** Change `pointerEvents` to `isHovered ? "auto" : "none"`.
  - **Action:** Remove the `_groupHover` logic.

### Phase 3: Cleanup
- [ ] **Task 3.1:** Remove legacy props.
  - **Action:** Delete the `{...({ group: true } as any)}` hack.

### Phase 4: Validation
- [ ] **Task 4.1:** Functional Check.
  - **Check:** Move mouse across the sidebar nodes.
  - **Expectation:** Background and "..." button appear and disappear instantly.
- [ ] **Task 4.2:** Build Check.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Task 081 attempted to fix this using framework props. Task 082 replaces that with a standard React pattern which is more reliable in complex DOM trees.
- **Anchor Point:** `FileTreeNode.tsx:25` - root container definition.
- **Side Effect:** This change will slightly increase the number of re-renders during sidebar exploration, but for <100 nodes, the impact is negligible and well within performance budgets.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `082-S1-IDEA-state-based-hover-fix.md`.
- **Docs:** Update `PROJECT_CONTEXT.md`.
- **Commit:** "fix: implement state-based hover for reliable sidebar interaction"

---

**Lock 3 Applied:** Checked the sidebar scale. With <100 tokens, a local state approach is the gold standard for reliability without any noticeable performance trade-off.
