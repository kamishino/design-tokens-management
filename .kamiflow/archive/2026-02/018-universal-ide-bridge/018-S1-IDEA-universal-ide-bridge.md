# 💡 IDEA: Universal IDE Bridge & Dev Settings

**ID:** 018
**Type:** IDEA
**Slug:** universal-ide-bridge
**Status:** APPROVED
**Chosen Option:** Option C (The Dev Hub Control)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Snippets Installed:** `menu`, `drawer` added to `src/components/ui`.
- **✅ Tech Stack Confirmation:** Vite handles `.env.local` with `VITE_` prefix. `vscode://`, `windsurf://`, `cursor://` protocols are standard for these IDEs.
- **✅ Scripting:** Node.js script can detect `process.cwd()` and write to `.env.local`.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Absolute paths vary across machines.
    - **Mitigation:** Automate path detection via a pre-dev script and allow manual override in the Settings Panel.

---

## 1. The Vision 👁️

Transform the Design Token Explorer into a **Universal Developer Hub**. We will implement a flexible IDE bridge that supports multiple editors (Windsurf, VS Code, Cursor) through a customizable protocol system. By adding a dedicated **Settings Panel**, users can manage their local environment configuration, including the absolute project root path—detected automatically but editable manually. This turns the Explorer into a mission-control interface for the entire design-to-code workflow.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User explicitly requested support for multiple IDEs (Windsurf priority), a unified "Open in IDE" menu, and automated path detection.
- **Why Option C?** It provides the most professional and robust solution. A dedicated Settings Panel ensures that the app remains functional across different developer environments without requiring code changes for local path adjustments.

## 3. Core Problem 🚩

- **IDE Lockdown:** Currently hardcoded to VS Code only.
- **Environment Fragility:** `ROOT_PATH` is hardcoded, making the "Jump to Code" feature fail on different machines.
- **Config Invisibility:** No UI to manage local preferences like the default IDE or custom paths.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Universal IDE Menu** | **Must Have** | Unified dropdown: "Open in Windsurf", "Open in VS Code", "Open in Cursor". |
| **Settings Drawer** | **Must Have** | Right-side panel to edit Root Path and select Default IDE. |
| **Auto-Path Detection** | **Must Have** | Script to generate `.env.local` with the current OS absolute path. |
| **Persistence** | **Must Have** | Save IDE preference and Path overrides to `localStorage`. |
| **Protocol Switcher** | **Must Have** | Map specific protocols (`vscode://`, `windsurf://`, `cursor://`) to selected IDE. |

## 5. Technical Approach 🏗️

1.  **Automation Script:** Create `scripts/init-env.js` to detect `pwd` and create/update `VITE_PROJECT_ROOT`. Add this to the `dev` script in `package.json`.
2.  **State Management:** Create a `useAppSettings` hook to manage `rootPath` and `preferredIde` (stored in `localStorage`).
3.  **UI Refactor:**
    - Implement `SettingsDrawer` component using the Chakra `drawer` snippet.
    - Implement `IdeMenu` component using the Chakra `menu` snippet.
4.  **Logic Update:** Update `getEditorLink` in `token-grouping.ts` to accept a base path and protocol prefix dynamically.

## 6. Success Criteria ✅

- [ ] A settings icon exists in the header that opens a configuration Drawer.
- [ ] Changing the IDE in settings updates the default action of the "Open in IDE" button.
- [ ] The "Open in IDE" dropdown allows selecting a non-default IDE for a single action.
- [ ] Project runs on a new machine and automatically detects the correct absolute path.

## 7. Estimated Timeline ⏳

1.5 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/018-S1-IDEA-universal-ide-bridge.md` to create detailed specification.
