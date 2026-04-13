# 🏭 SPECIFICATION: The Realtime Token Lab (Sync Studio)

**ID:** 006
**Type:** SPEC
**Slug:** realtime-token-lab-sync-studio
**Parent:** 006-S1-IDEA-realtime-token-lab-sync-studio.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build an interactive Design Engine for real-time token manipulation and SSOT synchronization.
- **Core Painkiller:** The "Edit -> Build -> Preview" loop is too slow. Designers need a "What You See Is What You Get" (WYSIWYG) experience with direct sync to the codebase.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **change the brand primary color using an Okhsl picker** so that I can maintain perceptual lightness consistency.
  - _Acceptance:_ The color picker supports HEX, HSL, and Okhsl modes via `culori`.
- **Story:** As an **Accessibility Lead**, I want to **see APCA and WCAG contrast scores** between text and background colors in real-time.
  - _Acceptance:_ The floating bar displays dynamic contrast ratings derived from current playground values.
- **Story:** As a **Design Engineer**, I want to **link a semantic color to a primitive swatch** (e.g., `brand.primary` -> `blue.500`) via a dropdown.
  - _Acceptance:_ Selecting a primitive value updates the semantic token to use an alias reference `{color.blue.500}` instead of a hardcoded HEX.
- **Story:** As a **Developer**, I want to **apply my playground changes permanently** to the project JSON files.
  - _Acceptance:_ Clicking "Apply to Project" triggers a Vite Bridge API call that writes the updated values to the correct file in `tokens/clients/...`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Color Space Model (via culori)
export type ColorMode = 'hex' | 'hsl' | 'okhsl';

// 2. Contrast Data Model
export interface ContrastResult {
  wcag21: number; // Ratio (e.g. 4.5)
  apca: number; // Lc value (e.g. 75)
  isAccessible: boolean;
}

// 3. Local Bridge API Request
export interface SaveTokenRequest {
  clientId: string;
  projectId: string;
  tokens: {
    [path: string]: {
      $value: string;
      $type?: string;
    }
  };
}

// 4. Google Font Metadata
export interface GoogleFont {
  family: string;
  category: string;
  variants: string[];
}
```

## 3. API Signatures & Interfaces 🔌

- **Vite Plugin Middleware:** `POST /api/save-token`
  - *Params:* `SaveTokenRequest`
  - *Logic:* Parses request, identifies target JSON files using lineage logic, updates `$value` keys, and saves.
- **Component:** `FloatingLab` (React Fixed Component)
  - Props: `activeProject: string`
- **Hook:** `useContrast(foreground: string, background: string)`
  - Returns: `ContrastResult` using `culori.contrastWCAG21` and `culori.apca`.

## 4. Business Logic & Workflows 🧠

1.  **Vite Bridge Setup:**
    - Modify `vite.config.ts` to include a custom plugin with `configureServer`.
    - Handle `body-parsing` for JSON requests.
    - Implement file system writes using `fs.writeFileSync`.

2.  **Color Interaction:**
    - Input: HEX/HSL/Okhsl.
    - Process: Convert to HEX for CSS Variable injection.
    - Logic: Use `culori` converters (`formatHex`, `okhsl`).

3.  **Alias Reference Logic:**
    - If user selects a primitive from the list, the playground override value becomes the reference string: `{color.path.to.token}`.
    - The build script (`build-tokens.js`) must be confirmed to handle these references correctly (Style Dictionary does this by default).

4.  **Google Fonts Integration:**
    - Use a dynamic link tag: `https://fonts.googleapis.com/css2?family=[Family]:wght@400;700&display=swap`.
    - Inject this tag into the head when a new font is selected.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Okhsl to HEX:** Verify `convertOkhslToHex({h: 0, s: 1, l: 0.5})` returns the correct Red HEX.
- **TC-2: Contrast Math:** Verify `calculateContrast("#000", "#fff")` returns 21:1 (WCAG) and ~106 (APCA).
- **TC-3: Bridge Write:** Mock a POST request to `/api/save-token` and verify the file content changes.

### Assertion Strategy
- **Unit Tests:** Vitest for color conversion and contrast utilities.
- **Integration Test:** Manual verification of the "Apply" button's effect on local files.

## 5. UI/UX Specifications 🎨

- **Floating Lab Bar:** 
    - Position: `bottom: 2rem`, `left: 50%`, `transform: translateX(-50%)`.
    - Visual: Frosted glass effect (`backdrop-filter: blur`), dark/light adaptive.
    - Sections: Color Pickers | Font Selector | Spacing Slider | Apply Button.
- **Contrast Indicator:** Small badges (AAA/AA/Fail) next to color pickers.

## 6. Integration Points 🔗

- **Culori:** The engine for all color math.
- **Vite Dev Server:** Acting as our local backend.
- **Google Fonts:** External asset provider.

## 7. Non-Goals & Constraints ⛔

- **No Multi-Project Sync:** Only syncs to the currently selected project.
- **No Undo/Redo:** Changes are applied immediately to playground state.
- **No full APCA complexity:** Use a simplified APCA implementation for now.

## 8. Open Questions ❓

- How do we handle complex objects (Typography) in the "Apply" logic?
    - *Decision:* For Task 006, only support single-value tokens (Color, Spacing). Typography overrides will be added in Task 007.
