# 💡 IDEA: Hierarchical Restructuring & Smart Build

**ID:** 003
**Type:** IDEA
**Slug:** hierarchical-restructuring-smart-build
**Status:** APPROVED
**Chosen Option:** Option B (Smart Lineage)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `tokens/global/` (Exists with base, alias, generated).
    - `tokens/client/` (Exists but flat).
    - `tokens/project/` (Exists but flat).
    - `scripts/build-tokens.js` (Current build script using static hierarchy).

- **✅ Tech Stack Confirmation:**
    - **Scripting:** Node.js / Style Dictionary.
    - **Logic:** Physical directory traversal for inheritance.

- **⚠️ Assumptions & Risks:**
    - **Assumption:** Client and Project names are derived from folder names.
    - **Risk:** Deeply nested folders might exceed OS path limits (unlikely for this scale).
    - **Risk:** Existing `build-tokens.js` needs a complete rewrite of the `source` resolution logic.

---

## 1. The Vision 👁️

Implement a **Physical Mirror Architecture** where the folder structure `tokens/clients/[client]/projects/[project]` explicitly defines the token inheritance. A "Smart Build" script will eliminate the need for manual configuration by automatically resolving the lineage: it will start from the Global base, layer on the Client's specific branding, and finally apply Project-level overrides. This provides a clear, zero-config DX for developers managing hundreds of brands and sub-projects.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User prefers nested folders for physical organization. Most projects only override specific parts (components, font family) rather than re-defining the whole system. Themes are generally shared but can be seasonal.
- **Why Option B?** It aligns with the mental model of "Inheritance through Location". It avoids the overhead of managing `config.json` files (Option C) while being more flexible than forcing a rigid sub-folder structure on every leaf project (Option A).

## 3. Core Problem 🚩

- **Flat Management:** The current `client/` and `project/` folders don't show the relationship between a client and its many projects.
- **Manual Build Config:** Adding a new project currently requires updating the build script or manually specifying glob patterns.
- **Inconsistent Layers:** No clear standard for where a Client's semantic alias ends and a Project's component override begins.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Nested Structure** | **Must Have** | Reorganize to `tokens/clients/[client]/projects/[project]`. |
| **Lineage Resolver** | **Must Have** | Logic to find all parent folders from a given project path. |
| **Multi-Target Build** | **Must Have** | Command to build a specific project (e.g., `npm run build --project=client-a/proj-1`). |
| **Fallback Logic** | **Should Have** | Ensure Global tokens are always included even if Client/Project folders are empty. |
| **Automatic Themes** | **Could Have** | Auto-detect `themes/` folders in the lineage. |

## 5. Technical Approach 🏗️

1.  **Refactor Directory:** Move files from `tokens/client/` and `tokens/project/` to the new `tokens/clients/...` structure.
2.  **Logic Update (`scripts/build-tokens.js`):**
    - Implement a `resolveLineage(targetPath)` function.
    - For `tokens/clients/brand-a/projects/dashboard`:
        - Include `tokens/global/**/*.json`.
        - Include `tokens/clients/brand-a/*.json` (Client level).
        - Include `tokens/clients/brand-a/projects/dashboard/*.json` (Project level).
3.  **CLI Argument Handling:** Use `process.argv` to capture the target project.
4.  **Verification:** Build two different projects from the same client and verify they share client tokens but have unique project tokens.

## 6. Success Criteria ✅

- [ ] Files are organized under `tokens/clients/`.
- [ ] Running `npm run build:tokens --project=brand-a/app-1` builds a unique CSS file for that project.
- [ ] CSS output correctly merges: Global (Layer 1) + Client (Layer 2) + Project (Layer 3).
- [ ] Build script correctly handles missing intermediate layers (e.g., no project-specific tokens).

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/003-S1-IDEA-hierarchical-restructuring-smart-build.md` to create detailed specification.
