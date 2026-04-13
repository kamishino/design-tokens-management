# 🏭 SPECIFICATION: High-Performance Studio Overhaul

**ID:** 011
**Type:** SPEC
**Slug:** high-performance-studio-overhaul
**Parent:** 011-S1-IDEA-high-performance-studio-overhaul.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a lightning-fast, intelligent Design Engine for real-time token manipulation.
- **Core Painkiller:** Eliminating UI lag and provides design intelligence (contrast suggestions) while maintaining a high aesthetic standard.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want the **Color Picker to open instantly** so that my workflow isn't interrupted by "heavy" UI.
  - _Acceptance:_ Popover content is lazy-rendered and only mounted when the trigger is clicked.
- **Story:** As a **UI Developer**, I want **standardized UI components (Inputs, Selects)** so that the dashboard looks professional and consistent.
  - _Acceptance:_ Chakra UI Snippets are installed and used across all Studio components.
- **Story:** As a **Design Engineer**, I want **color math to happen in the background** so that the main UI thread remains responsive during rapid slider movement.
  - _Acceptance:_ All `culori` conversions and contrast checks are executed via a Web Worker.
- **Story:** As an **Accessibility Specialist**, I want the system to **suggest better colors from my system** if the current choice fails contrast checks.
  - _Acceptance:_ A "Suggestions" section appears in the Color Panel showing base swatches with higher contrast scores.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Worker Message Protocol
export type WorkerAction = 'convert' | 'contrast' | 'suggest';

export interface WorkerRequest {
  id: string;
  action: WorkerAction;
  payload: any;
}

export interface WorkerResponse {
  id: string;
  data: any;
  error?: string;
}

// 2. Suggestion Model
export interface ColorSuggestion {
  id: string; // e.g., "color.blue.600"
  hex: string;
  wcag: number;
  apca: number;
}

// 3. UI State for Lazy Panels
export interface PanelState {
  isOpen: boolean;
  activeChannel: 'primary' | 'secondary' | 'accent' | 'text' | 'bg' | null;
}
```

## 3. API Signatures & Interfaces 🔌

- **Web Worker:** `color-worker.ts`
  - `onmessage(e: MessageEvent<WorkerRequest>)`
- **Hook:** `useColorWorker()`
  - Returns: `{ convert, calculateContrast, suggestSwatches, loading }`
- **Component:** `StudioHeader`
  - Props: `onUndo, onRedo, canUndo, canRedo, activeProject`
- **Component:** `ContrastBadgeStack`
  - Props: `wcag: number, apca: number`

## 4. Business Logic & Workflows 🧠

1.  **Chakra Snippet Integration:**
    - Execute `npx @chakra-ui/cli snippet add --yes`.
    - Replace raw HTML/Chakra-lite components with the new snippet-based UI (e.g., `src/components/ui/button.tsx`).

2.  **Web Worker Lifecycle:**
    - Initialize worker instance in `useColorWorker` hook.
    - Use a `Map` to track pending requests and resolve promises when worker replies.
    - Debounce slider inputs before sending to worker to prevent message flooding.

3.  **Lazy Mounting Strategy:**
    - Use `Popover.Root lazyMount unmountOnExit` (Chakra v3 features).
    - Ensures only one Color Picker is active in memory at a time.

4.  **Smart Suggestion Logic:**
    - Goal: Find colors in `Global > Base` that satisfy WCAG 2.1 (4.5:1 for AA).
    - Logic: 
        1. Scan `baseColors` from `tokens/global/base/colors.json`.
        2. Calculate contrast for every swatch against the *opposite* color (e.g., if editing Primary, check against Background).
        3. Sort by contrast and return Top 3.

5.  **UI Refactor (Floating Bar):**
    - Remove Spacing slider.
    - Add HEX code display (e.g. `#A0544F`) next to each color dot.
    - Add Contrast status (✅ / ❌) next to the active pairs.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Worker Roundtrip:** Send HEX -> Get Oklch via Worker -> Verify correctness.
- **TC-2: Suggestion Accuracy:** Current BG is white, current Primary is light blue (WCAG 2.0) -> Verify suggestions include a dark blue swatch.
- **TC-3: Lazy Render:** Verify that the ColorPicker DOM node is NOT present until the trigger is clicked.

### Assertion Strategy
- **Unit Tests:** Vitest for the suggestion algorithm logic.
- **Performance Profiling:** Check "Long Tasks" in Chrome DevTools during slider movement.

## 5. UI/UX Specifications 🎨

- **Theme:** High-density, professional utility.
- **Floating Bar (Refined):**
    - [Undo] [Redo] | [P #hex ✅] [S #hex] [A #hex] [T #hex] [B #hex] | [Scale v] | [Apply]
- **Color Panel:**
    - Side-by-side Diff: [Old Color Square] vs [New Color Square].
    - "Recommended Swatches" section with clickable color pills.

## 6. Integration Points 🔗

- **Chakra UI CLI:** For UI snippets.
- **Vite:** For Worker bundling (`?worker` import).
- **culori:** Running inside the Worker.

## 7. Non-Goals & Constraints ⛔

- **No full APCA lookup table:** Use simplified math.
- **No support for legacy browsers:** Web Workers are mandatory.

## 8. Open Questions ❓

- Should the worker also handle Font metadata?
    - *Decision:* No, keep the worker focused on math-heavy color operations.
