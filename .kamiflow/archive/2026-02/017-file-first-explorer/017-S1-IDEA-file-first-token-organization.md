# 💡 IDEA: File-First Token Organization (Atomic Explorer)

**ID:** 017
**Type:** IDEA
**Slug:** file-first-token-organization
**Status:** APPROVED
**Chosen Option:** Option C (The Atomic Explorer)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `tokens/global/base/`: Contains 11 JSON files.
    - `src/hooks/useGlobalTokens.ts`: Needs refactor to include source file info.
    - `src/utils/token-grouping.ts`: Needs refactor to group by file.
    - `src/components/explorer/CategoryAccordion.tsx`: Needs to display "Open in VS Code" links.

- **✅ Tech Stack Confirmation:**
    - **Frontend:** React + Chakra UI v3.
    - **Deep Link:** `vscode://file/[absolute_path]` for editor integration.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** The user is using VS Code. If not, the link will just do nothing.
    - **Risk:** Hardcoding the absolute path `D:\Tools\design-tokens-management` makes the code less portable. 
    - **Mitigation:** Try to derive the root path or provide a setting in `.kamirc.json` / `PROJECT_CONTEXT.md` for the "Editor Root Path".

---

## 1. The Vision 👁️

Create a 1:1 mapping between the **App UI** and the **Code Repository**. We will reorganize the Global Primitives Explorer to be **File-Driven**, where each Accordion represents an actual JSON file in the system. Beyond just viewing, we will introduce "Atomic Shortcuts" that allow developers to jump instantly from a token in the UI to its source definition in VS Code, creating a seamless bridge between design inspection and code editing.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User found logical categorization (Task 016) less stable than following the physical file structure. Specific requirements were added: Beautifully formatted file names, persistent sub-categories, and smart hiding of singleton headers.
- **Why Option C?** It transforms the Explorer from a "Reader" into a "Dev Tool". The "Open in VS Code" feature provides immediate utility for the Technical Co-Founder persona, making the design-to-code workflow significantly faster.

## 3. Core Problem 🚩

- **Conceptual Drift:** Logic-based categories (like "Effects") sometimes obscure where a token actually lives in the file system.
- **Maintenance Friction:** When a token needs changing, the developer has to manually navigate the folder tree to find the right JSON.
- **UI Redundancy:** Singleton groups (files with only one category) create unnecessary nested headers (e.g., Grid > Grid).

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **File-Based Grouping** | **Must Have** | Accordions now map 1:1 to base JSON files. |
| **Nice Formatting** | **Must Have** | `z-index` -> `Z-Index`, `colors` -> `Colors`. |
| **Singleton Optimizer** | **Must Have** | Auto-hide sub-headers if a file only has 1 sub-category. |
| **Jump to Editor** | **Must Have** | VS Code deep links next to file titles. |
| **Path Preservation** | **Must Have** | Update `TokenDoc` to store `sourceFile` metadata. |

## 5. Technical Approach 🏗️

1.  **Data Layer Refactor:**
    - Update `TokenDoc` interface to include `sourceFile: string`.
    - Modify `useGlobalTokens` fetch loop to pass the filename into `parseTokensToDocs`.
2.  **Grouping Refactor (`token-grouping.ts`):**
    - Remove the hardcoded `CATEGORY_MAP`.
    - Group primarily by `token.sourceFile`.
    - Implement a sorting helper that handles "base" or "general" sub-categories first.
3.  **UI Components:**
    - **Sidebar/Outline:** Update to show file names.
    - **Accordion:** Add a "Code" icon button that triggers the `vscode://` link.
4.  **Configuration:**
    - Reference the project root path from a new constant or env variable to build absolute paths for deep links.

## 6. Success Criteria ✅

- [ ] There are exactly 11 accordions (or however many files are in `base/`).
- [ ] Clicking the "Open in Editor" button opens the correct JSON file in VS Code.
- [ ] `grid.json` (singleton) does NOT show a "Grid" sub-header inside its accordion.
- [ ] `colors.json` still shows "Neutral", "Blue", etc. headers.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/017-S1-IDEA-file-first-token-organization.md` to create detailed specification.
