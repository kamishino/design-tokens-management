# 🏭 SPECIFICATION: Math-based Token Visualizers & Playground

**ID:** 005
**Type:** SPEC
**Slug:** math-token-visualizers-playground
**Parent:** 005-S1-IDEA-math-token-visualizers-playground.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build an interactive lab for Design Tokens.
- **Core Painkiller:** Designers cannot easily "feel" the impact of mathematical token changes (Modular Scale, Grid) without a real-time feedback loop.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **adjust the Modular Scale ratio via a slider** so that I can find the perfect typography balance for the brand.
  - _Acceptance:_ Moving the ratio slider updates all `--fontSizeScaleX` variables in real-time on the spec sheet.
- **Story:** As a **Frontend Developer**, I want to **toggle a Grid Overlay** so that I can verify if my UI components align with the defined grid system tokens.
  - _Acceptance:_ Enabling the overlay shows 12 columns with widths and gutters calculated from the current tokens.
- **Story:** As a **Design Engineer**, I want to **reset all playground changes** so that I can quickly revert to the "Single Source of Truth" defined in the JSON files.
  - _Acceptance:_ Clicking "Reset" clears the temporary `<style>` tag and restores original values.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Playground Override State
export interface TokenOverrides {
  [variableName: string]: string | number;
}

// 2. Visualizer Metadata
export interface TypographyStep {
  step: string; // e.g., "0", "1", "minus-1"
  size: string; // e.g., "16px"
  variable: string; // e.g., "--fontSizeScale0"
}

export interface GridConfig {
  columns: number;
  gutter: string;
  container: string;
}
```

## 3. API Signatures & Interfaces 🔌

- **Hook:** `useTokenPlayground()`
  - Returns: `{ overrides, updateOverride, resetOverrides, injectStyles }`
- **Component:** `TypographyVisualizer`
  - Props: `baseSize: number`, `ratio: number`
- **Component:** `GridLayoutVisualizer`
  - Props: `showOverlay: boolean`
- **Utility:** `getVariableValue(name: string): string`
  - Logic: Uses `getComputedStyle(document.documentElement).getPropertyValue(name)`.

## 4. Business Logic & Workflows 🧠

1.  **State Management:**
    - Use React `useState<TokenOverrides>` to track user changes.
    - `updateOverride(name, val)` adds a new entry to the object.

2.  **Real-time Injection:**
    - A `useEffect` watches the `overrides` object.
    - It generates a string: `:root { --var1: val1; --var2: val2; }`.
    - It writes this string into a `<style id="token-playground">` tag in the `<head>`.

3.  **Typography Calculation (Playground mode):**
    - When the Ratio slider moves, the app recalculates all steps: `base * (ratio ^ step)`.
    - These calculated values are injected as overrides for the `--fontSizeScaleX` variables.

4.  **Grid Overlay Implementation:**
    - A fixed `div` with `z-index: 9999` and `pointer-events: none`.
    - Inside, a flex container with 12 columns.
    - Column background: `rgba(255, 0, 0, 0.1)`.
    - Gutter width: sourced from `--gridGutterDesktop` (or overridden value).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Style Injection:** `updateOverride('--test', '10px')` -> Verify `<style>` tag contains `--test: 10px`.
- **TC-2: Reset Logic:** `resetOverrides()` -> Verify `<style>` tag is empty or removed.
- **TC-3: Math Sync:** Ensure the spec sheet displays the *overridden* value, not the original one from the CSS file.

### Assertion Strategy
- **Unit Tests:** Vitest for the override string generation logic.
- **Smoke Test:** Manual verification of the Grid Overlay alignment.

## 5. UI/UX Specifications 🎨

- **Layout:** Three Tabs:
    1. **Colors:** The existing color grid.
    2. **Typography:** Spec sheet (left) + Controls (right).
    3. **Layout:** Grid preview (top) + Grid overlay toggle + Sliders (bottom).
- **Controls:** Chakra UI `Slider` and `NumberInput` for precision.

## 6. Integration Points 🔗

- **Chakra UI:** Used for all interactive components.
- **W3C Tokens:** The visualizer specifically targets the naming convention established in Task 002.

## 7. Non-Goals & Constraints ⛔

- **No Persistence:** Playground changes are lost on refresh (unless we add localStorage later).
- **No JSON Sync:** This task does NOT update the source `.json` files.

## 8. Open Questions ❓

- Should we support "Seasonal Themes" overrides here?
    - *Decision:* Not yet. Focus on Math-based tokens first.
