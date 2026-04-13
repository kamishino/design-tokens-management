# 🔨 BUILD: UI Refinement - Simplified IDE Menu & Layout Alignment

**ID:** 029
**Type:** BUILD
**Slug:** ui-refinement-ide-menu-layout
**Status:** READY
**Reference:** `029-S2-SPEC-ui-refinement-ide-menu-layout.md`

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target 1:** `src/components/explorer/IdeMenuButton.tsx`
  - Current: Split-button with `inline-grid`, `LuCode` and `LuChevronDown`.
  - Action: Simplify to single `IconButton` with `LuMoreHorizontal`.
- **Target 2:** `src/components/explorer/CategoryAccordion.tsx`
  - Current: Uses an `HStack` wrapper around `AccordionItemTrigger` with absolute `Box` for `IdeMenuButton`.
  - Action: Remove `HStack` wrapper complexity, move `IdeMenuButton` inside `AccordionItemTrigger`.

## 2. Implementation Tasks 🔨

### Task 1: Simplify IdeMenuButton Component
- [ ] **Action:** Refactor `src/components/explorer/IdeMenuButton.tsx`.
  - Replace `LuChevronDown` with `LuMoreHorizontal`.
  - Remove `LuCode` and the primary `Link`.
  - Remove `display="inline-grid"` and related border/divider styles.
  - Simplify to a single `MenuTrigger` wrapping an `IconButton`.
  - **Anchor:** `export const IdeMenuButton = ...`

### Task 2: Refactor CategoryAccordion Layout
- [ ] **Action:** Refactor `src/components/explorer/CategoryAccordion.tsx`.
  - Remove the `HStack` that wraps `AccordionItemTrigger`.
  - Move `onMouseEnter`/`onMouseLeave` (hover state) to the `AccordionItem` or a simpler container.
  - Remove the absolute `Box` wrapper.
  - Insert `<IdeMenuButton />` inside `<AccordionItemTrigger>` after the `<Heading>`.
  - Wrap `<IdeMenuButton />` in a `Box` with `onClick={(e) => e.stopPropagation()}`.
  - Apply `opacity` based on `isHovered` to the new wrapper.
  - **Anchor:** `const CategoryAccordionItem = ...`

### Task 3: Visual Polish & Verification
- [ ] **Action:** Adjust spacing.
  - Ensure `IdeMenuButton` has enough margin from the text.
  - Verify alignment with the native accordion chevron.

## 3. Validation Plan 🧪

- **Syntax:** `node --check` or `tsc --noEmit`.
- **Functional:**
  - [ ] Row hover reveals `...` button.
  - [ ] Clicking `...` button opens IDE selection menu.
  - [ ] Clicking `...` button does NOT toggle accordion.
  - [ ] Layout is stable (no shifts on hover).
- **Visual:** Match the "Integrated Flow" vision.
