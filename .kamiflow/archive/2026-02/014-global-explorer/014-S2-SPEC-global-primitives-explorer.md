# 🏭 SPECIFICATION: Global Primitives Explorer

**ID:** 014
**Type:** SPEC
**Slug:** global-primitives-explorer
**Parent:** 014-S1-IDEA-global-primitives-explorer.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with full visibility into the 3-layer architecture.
- **Core Painkiller:** Lack of immediate visibility of the atomic "Global" layer within the interactive Explorer tool.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **see a dedicated tab for Global tokens** so that I can audit the atomic building blocks of the entire design system.
  - _Acceptance:_ A "Global Primitives" tab appears in `TokenViewer` and displays tokens in a table format.
- **Story:** As a **Developer**, I want the **Explorer to load tokens automatically from the file system** so that I don't have to manually maintain static lists in the code.
  - _Acceptance:_ `TokenViewer` crawls `tokens/global/base/` and populates the UI dynamically.
- **Story:** As a **UI Engineer**, I want to **see which base swatch a semantic color is using** so that I can understand the design system's intent.
  - _Acceptance:_ `FloatingLab` displays a "Reference" badge (e.g., `blue.500`) when the current color matches a base swatch.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Aggregated Base Tokens
export interface BaseTokenRegistry {
  [category: string]: TokenDoc[]; // category = file name like "colors", "spacing"
}

// 2. Reference Match Result
export interface ReferenceMatch {
  id: string; // e.g., "color.neutral.500"
  exactMatch: boolean;
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `fetchAllBaseTokens(): Promise<BaseTokenRegistry>`
  - *Logic:* Fetches the list of files in `tokens/global/base/` and then fetches each JSON.
- **Function:** `findReferenceMatch(value: string, swatches: TokenDoc[]): ReferenceMatch | null`
  - *Logic:* Compares hex/value strings to find the closest match in the base registry.
- **Component:** `BaseExplorerTab`
  - Props: `registry: BaseTokenRegistry`

## 4. Business Logic & Workflows 🧠

1.  **Dynamic Discovery:**
    - Since the frontend cannot directly "list" files, we will use a static array of base file names (animation, colors, grid, etc.) derived from the Reconnaissance step.
    - Loop and fetch: `fetch('/tokens/global/base/[filename].json')`.

2.  **Aggregation & Categorization:**
    - Parse each JSON using the existing `parseTokensToDocs`.
    - Group by the source filename to create sections in the Table.

3.  **Reference Linkage:**
    - In `FloatingLab`, when `overrides['--brandPrimary']` changes:
        - Scan the `colors` category of the base registry.
        - If a swatch HEX matches the current HEX, set `activeReference` state.
        - Display as a small label: `Ref: {color.[name]}`.

4.  **UI Integration:**
    - Insert "Global" as the first Tab in `Tabs.Root`.
    - Pass the aggregated registry to the `TokenTable` component (reused from Docs).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Reference Matching:** HEX `#FFFFFF` -> Matches `color.white`.
- **TC-2: Registry Aggregation:** Verify that the logic correctly combines tokens from `spacing.json` and `colors.json` into the registry object.
- **TC-3: Case Sensitivity:** Matching should be case-insensitive for HEX codes.

### Assertion Strategy
- **Unit Tests:** For the matching logic.
- **Visual Check:** Ensure the "Global" tab is populated upon app load.

## 5. UI/UX Specifications 🎨

- **Global Tab UI:**
    - Search filter at the top.
    - Large table with sub-headings for each category.
    - Swatches for colors, numeric values for spacing/radius.
- **Floating Bar Update:**
    - The color trigger now expands slightly to show the reference name if a match is found.

## 6. Integration Points 🔗

- **token-parser.ts:** Reusing the flattening logic.
- **TokenTable.tsx:** Reusing the table UI from Task 013.

## 7. Non-Goals & Constraints ⛔

- **No Editing of Base Tokens:** The Global tab is Read-Only in this task.
- **No recursive folder scan:** Only scan the flat `base/` directory.

## 8. Open Questions ❓

- How to handle multiple matches? (e.g. `neutral.500` and `brand.base` having the same HEX).
    - *Decision:* Show the first match found in the "Global" category specifically.
