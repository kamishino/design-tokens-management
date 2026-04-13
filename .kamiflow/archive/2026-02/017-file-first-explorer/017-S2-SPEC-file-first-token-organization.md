# 🏭 SPECIFICATION: File-First Token Organization (Atomic Explorer)

**ID:** 017
**Type:** SPEC
**Slug:** file-first-token-organization
**Parent:** 017-S1-IDEA-file-first-token-organization.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with tight integration between App UI and Codebase.
- **Core Painkiller:** Navigating the physical file structure through the UI and jumping to source code for editing.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **Explorer to match my folder structure** so that I know exactly which JSON file manages which token.
  - _Acceptance:_ Accordion items correspond to files in `tokens/global/base/*.json`.
- **Story:** As a **Technical Lead**, I want to **open a token file in VS Code from the UI** so that I can edit it immediately without browsing folders.
  - _Acceptance:_ Clicking the editor icon next to "Colors" opens `colors.json` in VS Code.
- **Story:** As a **UI Designer**, I want a **clean interface without redundant headers** for simple files.
  - _Acceptance:_ If `grid.json` only contains one group, no sub-header is displayed inside the accordion.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { TokenDoc } from "../../utils/token-parser";

// 1. Updated TokenDoc Metadata
export interface TokenDoc {
  id: string;
  name: string;
  path: string[];
  value: any;
  type: string;
  description?: string;
  cssVariable: string;
  jsPath: string;
  sourceFile: string; // e.g., "colors.json"
}

// 2. File-Based Category Model
export interface FileCategory {
  id: string; // technical filename (colors.json)
  title: string; // formatted name (Colors)
  absolutePath: string; // for editor deep links
  subCategories: SubCategory[]; // Groups within the file
  totalCount: number;
}

export interface SubCategory {
  id: string;
  name: string;
  tokens: TokenDoc[];
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `groupTokensByFile(tokens: TokenDoc[]): FileCategory[]`
  - *Logic:* 
    1. Group tokens by `sourceFile`.
    2. Within each file group, further group by the 2nd path segment (sub-category).
    3. Calculate if `subCategories.length === 1`.
- **Utility:** `getEditorLink(filename: string): string`
  - *Logic:* Combines `ROOT_PATH` + `PATH_TO_TOKENS` + `filename` into `vscode://file/...`.
- **Component:** `FileAccordionItem`
  - Props: `category: FileCategory`.
  - Features: Header with Title + "Open in VS Code" button.

## 4. Business Logic & Workflows 🧠

1.  **Data Enrichment:**
    - Update `useGlobalTokens` to pass the current filename being fetched to `parseTokensToDocs`.
    - Update `parseTokensToDocs` to accept an optional `sourceFile` parameter and assign it to every token.

2.  **Formatting Logic:**
    - Helper `formatFileName(str)`: `z-index` -> `Z-Index`, `colors` -> `Colors`.

3.  **Singleton Suppression:**
    - In `CategoryAccordion.tsx`: 
      - If `category.subCategories.length === 1`, render the `TokenTable` directly without the sub-header.
      - Else, render sub-headers as in Task 016.

4.  **Deep Link Construction:**
    - Root: `D:/Tools/design-tokens-management` (Derive from environment or hardcode for now as per Option C).
    - Base Path: `/tokens/global/base/`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Source Attribution:** Every token should have a `sourceFile` property matching its JSON origin.
- **TC-2: Singleton Detection:** `grid.json` group should report `subCategories.length === 1`.
- **TC-3: Editor Link Generation:** `colors.json` -> `vscode://file/D:/Tools/design-tokens-management/tokens/global/base/colors.json`.

### Assertion Strategy
- **Unit Tests:** Refactor `token-grouping.test.ts` to check `FileCategory` structure.
- **Manual Verification:** Click the VS Code icon and ensure the editor focuses the correct file.

## 5. UI/UX Specifications 🎨

- **Accordion Header:** 
    - Left: Icon (Folder or JSON icon) + Title.
    - Right: Badge (Count) + "Open in Editor" Icon Button (on hover).
- **Search:** Filtering now groups by file. If a file has no matching tokens, the accordion is hidden during search.

## 6. Integration Points 🔗

- **useGlobalTokens.ts:** Enhanced data fetching.
- **TokenViewer.tsx:** The main entry point for the new File-First Explorer.

## 7. Non-Goals & Constraints ⛔

- **No line-number targeting:** The link opens the file, but doesn't scroll to the specific token line.
- **VS Code Specific:** Other editors (WebStorm, Cursor) are not explicitly supported but may work if they register for `vscode://`.

## 8. Open Questions ❓

- How to handle files without sub-categories in the path?
    - *Decision:* Group under "Base" and apply the singleton suppression logic.
