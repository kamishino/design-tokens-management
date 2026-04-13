# 🏭 SPECIFICATION: Token Documentation Portal

**ID:** 013
**Type:** SPEC
**Slug:** token-documentation-portal
**Parent:** 013-S1-IDEA-token-documentation-portal.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a Single Source of Truth for Design Tokens with an automated Documentation Site.
- **Core Painkiller:** Bridging the communication gap between design JSON files and developer usage through automated, high-fidelity documentation.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want to **view a list of all available color tokens** so that I can copy the correct CSS variable name for my code.
  - _Acceptance:_ The `/docs` site displays a table of color tokens with HEX codes and CSS variable names.
- **Story:** As a **Design System Lead**, I want to **include design guidelines in Markdown** alongside my tokens so that I can explain the "how-to" of our system.
  - _Acceptance:_ The sidebar includes links to Markdown files (e.g., "Color Principles") which render with standard formatting.
- **Story:** As a **Frontend Engineer**, I want to **see a JS usage snippet** for every token so that I can use them in my React theme objects.
  - _Acceptance:_ Clicking a token or viewing its detail shows: `tokens.brand.primary` (JS) and `var(--brandPrimary)` (CSS).

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Documentation Tree Structure
export interface DocPage {
  id: string;
  title: string;
  type: 'markdown' | 'token-group';
  sourcePath: string; // .md path or token category
  content?: string;
}

// 2. Token Documentation Model
export interface TokenDoc {
  name: string;
  path: string[];
  value: string | number | object;
  type: string;
  description?: string;
  cssVariable: string;
  jsPath: string;
}

// 3. Navigation Schema
export interface DocNav {
  sections: {
    title: string;
    pages: DocPage[];
  }[];
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `parseTokensToDocs(json: object, prefix: string): TokenDoc[]`
  - *Logic:* Recursively flattens JSON into a flat array of `TokenDoc` objects.
- **Component:** `MarkdownRenderer(content: string)`
  - Props: Markdown raw string.
- **Component:** `TokenRow(token: TokenDoc)`
  - Displays: Swatch, Name, Value, Copy Buttons.

## 4. Business Logic & Workflows 🧠

1.  **Docs Engine Setup:**
    - App reads `public/tokens/manifest.json`.
    - Users select a "Project Context" (e.g., `brand-a/app-1`).
    - App fetches the corresponding `variables.css` (for variables) and raw JSON (for metadata).

2.  **Navigation Logic:**
    - Automate sidebar from token categories: `color`, `typography`, `spacing`, `grid`.
    - Merge with manual Markdown links from `public/docs/manifest.json`.

3.  **Code Generation (Snippets):**
    - CSS: Convert path `brand.primary` -> `--brandPrimary`.
    - JS: Convert path `brand.primary` -> `tokens.brand.primary`.
    - SCSS: Convert path `brand.primary` -> `$brand-primary`.

4.  **Markdown Parsing:**
    - Use `fetch` to load `.md` files from `public/docs/guidelines/*.md`.
    - Pass through `react-markdown`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: JSON Flattening:** Input deep JSON -> Output flat array with correct `jsPath` (e.g. `color.blue.500`).
- **TC-2: CSS Variable Naming:** Input path `["brand", "primary"]` -> Output `--brandPrimary`.
- **TC-3: MD Rendering:** Verify that code blocks in Markdown are highlighted correctly.

### Assertion Strategy
- **Unit Tests:** ViTest for the flattening and naming conversion utilities.
- **Integration Test:** Verify `/docs` route loads manifest and renders the first category correctly.

## 5. UI/UX Specifications 🎨

- **Layout:** 
    - Top: Global Search + Project Switcher.
    - Left: Sidebar (Hierarchy: Guidelines > Primitives > Semantic > Components).
    - Center: Main content area (Markdown or Token Table).
- **Aesthetic:** Minimalist, high contrast, clean typography.

## 6. Integration Points 🔗

- **react-markdown:** Core for documentation content.
- **react-syntax-highlighter:** For code snippets.
- **manifest.json:** The bridge connecting tokens to docs.

## 7. Non-Goals & Constraints ⛔

- **No CMS integration:** All documentation content is file-based (Git).
- **No Search Engine (v1):** Only basic filtering in the current view.

## 8. Open Questions ❓

- Where should we store the Markdown files?
    - *Decision:* `./public/docs/guidelines/` so they can be fetched dynamically by the frontend without a build step.
