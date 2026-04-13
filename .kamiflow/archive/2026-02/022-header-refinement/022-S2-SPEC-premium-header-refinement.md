# 🏭 SPECIFICATION: Premium Header Refinement

**ID:** 022
**Type:** SPEC
**Slug:** premium-header-refinement
**Parent:** 022-S1-IDEA-premium-header-refinement.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with a seamless control experience.
- **Core Painkiller:** Solving layout inconsistencies and height jumps in the main navigation bar.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want **all header elements to be vertically aligned** so that the interface looks professional and balanced.
  - _Acceptance:_ Every component in the header has `align="center"` and constant height.
- **Story:** As a **Developer**, I want the **Search bar to be always accessible** so that I can find tokens even when I'm looking at Typography or Layout specs.
  - _Acceptance:_ The Search input is moved from the Tab content to the global Sticky Header.
- **Story:** As a **Power User**, I want a **logical sequence of controls** so that my eye can scan from "Project Context" to "Global Search" to "Execution Actions".
  - _Acceptance:_ Header order is [Identity] -> [Project] -> [Search] -> [Studio/Utils].

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// No changes to underlying data models.
// Re-using projectCollection and searchTerm state.
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `TokenViewer`
  - *Refactor:* Local `searchTerm` state remains, but its UI input is moved to the header `Box`.
  - *Refactor:* Header `HStack` updated for better alignment and spacing.

## 4. Business Logic & Workflows 🧠

1.  **Header Component Mapping:**
    - Left Cluster:
        - `Heading`: "Design Token Manager"
        - `VStack` (small): Title + Subtitle (Explorer & Command Center)
        - `Divider` (Vertical): Separator.
        - `HStack` (Inline): "Target" text + `SelectRoot`.
    - Center Cluster:
        - `Box` (flex=1): Dynamic spacer.
        - `InputGroup`: Search bar with `LuSearch` icon.
        - `Box` (flex=1): Dynamic spacer.
    - Right Cluster:
        - `Button`: "Open Studio" (Primary action).
        - `Button`: "Reset" (Ghost style).
        - `IconButton`: "Settings" (Ghost style).

2.  **Search Logic:**
    - The `searchTerm` state already exists in `TokenViewer`.
    - Ensure the filter still applies correctly to the `categories` useMemo.

3.  **Visual Refinement:**
    - Header height: ~72px.
    - Search Bar width: `maxW="360px"`.
    - Project Select width: `w="180px"`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Vertical Alignment:** Visually verify all header icons and text baselines are aligned.
- **TC-2: Search Persistence:** Type in search -> Switch from "Global" tab to "Typography" -> Switch back -> Search term should remain and filter applied.
- **TC-3: Layout Density:** Ensure header doesn't wrap to 2 lines on a 1280px screen.

### Assertion Strategy
- **Visual Audit:** 100% vertical centering.
- **State Check:** `searchTerm` survives tab changes.

## 5. UI/UX Specifications 🎨

- **Alignment:** `alignItems="center"` on the master `HStack`.
- **Spacing:** `gap={6}` between major functional blocks.
- **Typography:** "Target Project" label should be extremely small (`8px` or `9px`) and uppercase to avoid visual competition with the Title.

## 6. Integration Points 🔗

- **TokenViewer.tsx:** The primary file for these changes.

## 7. Non-Goals & Constraints ⛔

- No new settings drawer/modal fields.
- No changes to the Studio view mode.

## 8. Open Questions ❓

- Should we add a "Shortcut" label to the Search bar?
    - *Decision:* Not yet, focus on layout first.
