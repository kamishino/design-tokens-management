# 💡 IDEA: Token Documentation Portal

**ID:** 013
**Type:** IDEA
**Slug:** token-documentation-portal
**Status:** APPROVED
**Chosen Option:** Option B (The Design Portal)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `public/tokens/manifest.json` (Exists, provides build targets).
    - `package.json` (Exists, target for new dependencies).
    - `src/App.tsx` (Current navigation entry).

- **✅ Tech Stack Confirmation:**
    - **Frontend:** React + Chakra UI v3.
    - **Docs Logic:** `react-markdown` for guidelines, custom JSON parser for token tables.
    - **Highlighter:** `react-syntax-highlighter` for snippets.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Documentation should be a "Standalone Site" (separate route/entry) but built from the same repo.
    - **Risk:** Dynamically loading dozens of JSON files might slow down the first paint. Mitigation: Cache JSON in memory after first fetch.
    - **Assumption:** Guidelines are stored as `.md` files in a dedicated directory.

---

## 1. The Vision 👁️

Transform raw JSON token data into a **Living Documentation Portal**. We will build a dedicated, high-fidelity documentation site that automatically generates tables, usage guidelines, and ready-to-use code snippets (CSS, SCSS, JS) from the Single Source of Truth. By integrating Markdown-based principles with auto-generated technical specs, we provide a unified resource for both Designers and Developers to understand and consume the design system.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User wants a "Standalone Site" experience with dynamic rendering from the manifest. Code snippets and Markdown guidelines are core requirements.
- **Why Option B?** It strikes the best balance between automated technical detail and manually curated design wisdom. A simple table (Option A) is too dry for a design system, while full branching/diffing (Option C) is overkill for this phase.

## 3. Core Problem 🚩

- **Inaccessibility:** Non-technical stakeholders can't read JSON files to understand the design system.
- **Consumption Friction:** Developers have to guess variable names or manually construct CSS paths.
- **Knowledge Gap:** Tokens tell you "what", but Guidelines tell you "why" and "how".

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Standalone Route** | **Must Have** | Dedicated URL/Route for Documentation. |
| **Sidebar Navigation** | **Must Have** | Group tokens by type (Colors, Typography, Spacing). |
| **Auto-Generated Tables** | **Must Have** | Extract `$value`, `$type`, and `$description` into clean rows. |
| **Markdown Renderer** | **Must Have** | Render `.md` files for design principles and usage guides. |
| **Code Snippets** | **Must Have** | "Copy Code" for CSS, SCSS, and JS (dot notation). |
| **Project Switcher** | **Should Have** | Switch between Global, Client, and Project docs via dropdown. |

## 5. Technical Approach 🏗️

1.  **Architecture:** Introduce `src/apps/docs/` as a sub-entry or a dedicated route `/docs`.
2.  **Data Fetching:** Create a `DocumentationEngine` that reads `manifest.json`, fetches project JSONs, and flattens them for display.
3.  **UI Components:**
    - `TokenTable`: Renders a categorized list of tokens.
    - `SnippetCard`: Shows how to use a specific token in different languages.
    - `MarkdownGuide`: Renders content from `/docs/guidelines/`.
4.  **Dependencies:** Install `react-markdown`, `remark-gfm`, and `react-syntax-highlighter`.
5.  **Refactor:** Ensure the `FloatingLab` doesn't overlap documentation content.

## 6. Success Criteria ✅

- [ ] A dedicated `/docs` route exists and loads correctly.
- [ ] Changing a token in the SSOT JSON updates the documentation table after build.
- [ ] Users can copy a CSS variable name with one click from the documentation.
- [ ] Design principles written in Markdown are rendered with proper formatting.

## 7. Estimated Timeline ⏳

2 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/013-S1-IDEA-token-documentation-portal.md` to create detailed specification.
