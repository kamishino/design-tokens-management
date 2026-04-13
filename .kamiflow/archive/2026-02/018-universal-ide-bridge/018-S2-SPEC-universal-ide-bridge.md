# 🏭 SPECIFICATION: Universal IDE Bridge & Dev Settings

**ID:** 018
**Type:** SPEC
**Slug:** universal-ide-bridge
**Parent:** 018-S1-IDEA-universal-ide-bridge.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with multi-IDE support.
- **Core Painkiller:** Hardcoded paths and single-IDE dependency blocking cross-machine usage and preferred workflows (Windsurf).

## 1. User Stories 👤

- **Story:** As a **Developer using Windsurf**, I want to **set Windsurf as my default IDE** so that I can jump to code in my preferred environment.
  - _Acceptance:_ Settings drawer allows selecting "Windsurf", and all "Open in IDE" buttons use `windsurf://` protocol.
- **Story:** As a **new contributor**, I want the **app to know my project path automatically** so that I don't have to manually configure it.
  - _Acceptance:_ A pre-dev script detects the absolute path and injects it via environment variables.
- **Story:** As a **Power User**, I want to **occasionally open a file in a different IDE** without changing my global settings.
  - _Acceptance:_ The "Open in IDE" button has a dropdown to pick any supported IDE on the fly.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. IDE Definition
export interface IDEConfig {
  id: string; // "vscode" | "windsurf" | "cursor"
  name: string;
  protocol: string; // "vscode://" | "windsurf://" | "cursor://"
}

// 2. Settings Model
export interface AppSettings {
  rootPath: string; // Absolute path to project root
  preferredIde: string; // IDE id
}

// 3. Supported IDEs Registry
export const SUPPORTED_IDES: IDEConfig[] = [
  { id: 'vscode', name: 'VS Code', protocol: 'vscode://' },
  { id: 'windsurf', name: 'Windsurf', protocol: 'windsurf://' },
  { id: 'cursor', name: 'Cursor', protocol: 'cursor://' },
];
```

## 3. API Signatures & Interfaces 🔌

- **Hook:** `useAppSettings()`
  - *Returns:* `{ settings, updateSettings, getFullIdePath(filename) }`.
  - *Persistence:* Hooks into `localStorage`.
- **Function:** `generateViteEnv(): void` (Node.js)
  - *Output:* Writes `VITE_PROJECT_ROOT=...` to `.env.local`.
- **Component:** `IdeMenuButton(props: { filename: string })`
  - *Displays:* Split button or Menu button showing the current default IDE with a dropdown.

## 4. Business Logic & Workflows 🧠

1.  **Path Resolution Logic:**
    - Priority 1: User override in `localStorage`.
    - Priority 2: `import.meta.env.VITE_PROJECT_ROOT`.
    - Priority 3: Hardcoded fallback (current path).

2.  **Link Generation Flow:**
    - Input: `filename` (e.g., `colors.json`).
    - Logic: Join `rootPath` + `/tokens/global/base/` + `filename`.
    - Prefix with `protocol` + `file/`.
    - Result: `windsurf://file/D:/path/to/project/tokens/global/base/colors.json`.

3.  **Persistence Workflow:**
    - On mount: `useAppSettings` loads from `localStorage`.
    - If `rootPath` is missing in storage, use the env var value.
    - If `preferredIde` is missing, default to `windsurf` (per Chef's request).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Protocol Mapping:** IDE id `windsurf` must return `windsurf://`.
- **TC-2: Path Sanitization:** Ensure trailing slashes in `rootPath` don't result in double slashes in the final link.
- **TC-3: Persistence:** Setting a new Root Path must survive a page reload.

### Assertion Strategy
- **Unit Tests:** For `getFullIdePath` utility logic.
- **Manual Verification:** Use the Settings Drawer to change IDE and verify the link in the Accordion header.

## 5. UI/UX Specifications 🎨

- **Header Icon:** `LuSettings` placed at the top right of the `TokenViewer`.
- **Settings Drawer:**
    - Form field for Root Path.
    - Segmented control or Select for Default IDE.
- **Accordion Header Update:**
    - Replace the single Code icon with a `Menu` component.
    - Main action: Default IDE.
    - List actions: Other IDEs.

## 6. Integration Points 🔗

- **Vite Env:** For initial path injection.
- **CategoryAccordion.tsx:** Primary consumer of the `IdeMenuButton`.

## 7. Non-Goals & Constraints ⛔

- **No Remote Editing:** Only local absolute file paths.
- **No Path Validation:** Assuming the user provides a valid OS path.

## 8. Open Questions ❓

- Should the ToC widget also have "Open in Editor" links?
    - *Decision:* No, keep them in the Accordion headers to avoid clutter.
