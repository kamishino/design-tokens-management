# 🏭 SPECIFICATION: Pro Floating Lab & Persistent History

**ID:** 010
**Type:** SPEC
**Slug:** pro-floating-lab-persistent-history
**Parent:** 010-S1-IDEA-pro-floating-lab-persistent-history.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Engine with an interactive "Design Lab" for real-time validation and synchronization.
- **Core Painkiller:** Lack of visual precision and safety in the design process (no undo, missing channels, and invisible relationship to base swatches).

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **search and select from Global Base colors** when configuring a Semantic alias so that I can maintain system integrity.
  - _Acceptance:_ The Color Panel includes a searchable list of swatches from `tokens/global/base/colors.json`.
- **Story:** As a **UI Developer**, I want to **undo and redo my token changes** so that I can experiment freely without fear of losing a good configuration.
  - _Acceptance:_ Persistent Undo/Redo buttons (synced with localStorage) allow navigating through at least 20 historical states.
- **Story:** As a **Design Engineer**, I want to **select a Typography Scale (e.g., Golden Ratio)** directly from the Floating Bar so that I can instantly verify heading hierarchies.
  - _Acceptance:_ A dropdown in the Floating Bar applies ratios from `tokens/global/base/scale.json` to the playground.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. History State Model
export interface HistoryState {
  overrides: Record<string, string | number>;
  timestamp: string;
  label: string; // e.g., "Changed Primary Color"
}

// 2. Swatch Library Model (Flattened for Search)
export interface Swatch {
  id: string; // e.g., "color.neutral.500"
  hex: string;
  group: string; // e.g., "neutral"
  name: string; // e.g., "500"
}

// 3. Local Storage Schema
export interface PlaygroundPersistence {
  history: HistoryState[];
  currentIndex: number;
}
```

## 3. API Signatures & Interfaces 🔌

- **Hook:** `usePersistentPlayground()`
  - Returns: `{ state, update, undo, redo, canUndo, canRedo }`
- **Component:** `SwatchLab(onSelect: (hex: string, id: string) => void)`
  - *Logic:* Parses `colors.json` and provides a search filter.
- **Component:** `TypeScaleSelector(activeRatio: number, onSelect: (val: number) => void)`
  - *Logic:* Fetches `scale.json` and renders options.

## 4. Business Logic & Workflows 🧠

1.  **5-Channel Sync:**
    - The Floating Bar will manage: `--brandPrimary`, `--brandSecondary`, `--brandAccent`, `--textPrimary`, `--bgCanvas`.
    - Each channel has its own `StudioColorPicker` trigger.

2.  **Swatch Linkage Logic:**
    - When a swatch is picked from `SwatchLab`:
        - Playground updates `$value` to the HEX.
        - *Crucial:* If the user clicks "Apply", the system should ideally save the *reference* `{color.blue.500}` instead of the hardcoded HEX.

3.  **Undo/Redo Workflow:**
    - Every change (debounced) or explicit "Apply" pushes a state to the history stack.
    - If `currentIndex < history.length - 1`, new changes truncate the "future" stack (standard Undo behavior).
    - Sync `history[currentIndex]` to the `TokenOverrides` state.

4.  **UI Overhaul:**
    - **Preview Cards:** Color circles will now display the HEX code and a small Badge for WCAG/APCA ratings inside the picker.
    - **Floating Bar:** Addition of `UndoButton` and `RedoButton` icons.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: History Persistence:** Change color -> Refresh Browser -> Undo button should still be active and restore the previous color.
- **TC-2: Swatch Search:** Type "red" -> SwatchLab should only show colors from the `red` group in `colors.json`.
- **TC-3: Scale Application:** Select "Phi" -> Verify `--typographyConfigScaleRatio` in playground becomes `1.618`.

### Assertion Strategy
- **Unit Tests:** `history` logic (undo/redo pointer movement).
- **Manual Check:** Confirm `localStorage` contains the `PlaygroundPersistence` object after changes.

## 5. UI/UX Specifications 🎨

- **Floating Bar (New):**
    - [ Undo ] [ Redo ] | [ Primary ] [ Secondary ] [ Accent ] [ Text ] [ BG ] | [ Type Scale v ] | [ Apply ]
- **Swatch Lab UI:**
    - Search input at the top.
    - Scrollable grid of circles with labels.
    - Grouped by "Primitives" (Global Base).

## 6. Integration Points 🔗

- **localStorage API:** For cross-refresh persistence.
- **tokens/global/base/*.json:** As the source of truth for design constraints.

## 7. Non-Goals & Constraints ⛔

- **No Multi-device Sync:** Sync is limited to the current browser.
- **No Conflict Resolution:** Last change always wins in history.

## 8. Open Questions ❓

- Should we store the history of "Applied" tokens only, or every "Playground" slider move?
    - *Decision:* Debounce slider moves (1s) and store as a single history entry to prevent stack pollution.
