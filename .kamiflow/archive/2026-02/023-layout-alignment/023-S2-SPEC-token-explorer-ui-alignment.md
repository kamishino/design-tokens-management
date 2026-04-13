# 🏭 SPECIFICATION: Token Explorer UI Alignment & Sticky Outline

**ID:** 023
**Type:** SPEC
**Slug:** token-explorer-ui-alignment
**Parent:** 023-S1-IDEA-token-explorer-ui-alignment.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with precise UI layouts.
- **Core Painkiller:** Solving visual misalignment in data tables and adjusting navigation widget positioning for the new sticky header.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want **all token tables to have the same column widths** so that I can scan variable names and values in a straight line as I scroll.
  - _Acceptance:_ The "Name", "Value", and "Usage" columns align perfectly across different categories.
- **Story:** As a **UI Designer**, I want the **File Outline to stay visible near the header** so that I can jump to other files without scrolling back to the top.
  - _Acceptance:_ The outline widget is sticky with an 88px top offset.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// No data model changes required for this UI-only refactor.
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `TokenTable`
  - *Refactor:* Update `Table.ColumnHeader` props for width control.
- **Component:** `ToCOutline`
  - *Refactor:* Update `Box` props for sticky positioning.

## 4. Business Logic & Workflows 🧠

1.  **Table Alignment Logic:**
    - Standardize the `Table.Root` to `table-layout: fixed` if necessary, or strictly enforce `width` on headers.
    - Swatch: `60px` (fixed).
    - Name: `30%`.
    - Value: `20%`.
    - Usage: `auto` (remaining space).
2.  **Sticky Math:**
    - Header height = `~72px`.
    - Desired gap = `16px`.
    - ToC `top` = `72 + 16 = 88px`.
3.  **Scroll Margin Logic:**
    - To prevent the sticky header from covering the target section when clicking ToC links, add `scrollMarginTop="100px"` to the `AccordionItem` or the specific category anchors.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Column Consistency:** Inspect multiple tables; verify that the "Name" column always starts at the same horizontal pixel position.
- **TC-2: Sticky Behavior:** Scroll to the bottom of the "Global" tab; verify the Outline remains fixed.
- **TC-3: Jump Precision:** Click a link in ToC; verify the category title is clearly visible below the header.

### Assertion Strategy
- **Manual Visual Audit:** 100% required.
- **Computed Styles Check:** Verify CSS `top` and `width` values in DevTools.

## 5. UI/UX Specifications 🎨

- **Typography:** Ensure `Text` within cells has `line-clamp: 1` or `truncate` to prevent row height jumps.
- **Outline Styling:** Keep the minimalist gray text but ensure it highlights when active (if possible).

## 6. Integration Points 🔗

- **src/components/docs/TokenTable.tsx:** Primary consumer of alignment changes.
- **src/components/explorer/ToCOutline.tsx:** Primary consumer of sticky changes.

## 7. Non-Goals & Constraints ⛔

- No functional changes to the search engine.
- No changes to the Studio view.

## 8. Open Questions ❓

- Should the table header be sticky too?
    - *Decision:* Not in this task. Keep it simple with the global header and outline stickiness first.
