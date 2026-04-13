# 🏭 SPECIFICATION: Upgrade Color Picker Pro

**ID:** 042
**Type:** SPEC
**Slug:** upgrade-color-picker-pro
**Parent:** 042-S1-IDEA-upgrade-color-picker-pro.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Figma <--> JSON <--> Frontend Project.
- **Core Painkiller:** Giải quyết sự thiếu hụt công cụ điều khiển màu sắc chuyên sâu (Oklch/HSL) và quản lý lịch sử màu sắc trong Studio.

## 1. User Stories 👤

- **Story:** As a UI Designer, I want to adjust colors using synchronized HSL and Oklch sliders to achieve visual precision.
  - _Acceptance:_ Changing any slider must update the HEX Picker and all other coordinate values immediately.
- **Story:** As a Designer, I want to view my recently selected colors so I don't have to manually re-enter HEX codes.
  - _Acceptance:_ Recent list stores up to 20 colors, displayed in the Swatches tab with a clear divider from Base Colors.
- **Story:** As a Technical Designer, I want color parameters displayed in a monospaced font for easy value comparison.
  - _Acceptance:_ All numeric values (L, C, H, S, L) and HEX codes use "Space Mono".

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// Define color coordinates structure
export interface ColorCoordinates {
  hex: string;
  hsl: { h: number; s: number; l: number };
  oklch: { l: number; c: number; h: number; mode?: 'oklch' };
}

// Swatch item definition
export interface SwatchItem {
  id: string;
  hex: string;
  group?: string;
  name?: string;
  isRecent?: boolean;
}

// LocalStorage schema for recent colors
export interface RecentColorsStorage {
  colors: string[]; // Array of HEX strings
  maxItems: number;
}
```

## 3. API Signatures & Interfaces 🔌

### 3.1 Custom Hooks
- **`useRecentColors(maxItems: number = 20)`**:
  - Return: `{ recentColors: string[], addColor: (hex: string) => void, clear: () => void }`
- **`useColorSync(initialColor: string)`**:
  - Return: `{ coords: ColorCoordinates, updateFromHex: (hex: string) => void, updateFromHSL: (hsl: HSL) => void, updateFromOklch: (oklch: Oklch) => void }`

### 3.2 UI Components
- **`TechValue(props: { label: string, value: string | number, unit?: string })`**: Displays label and value with "Space Mono" font.
- **`ColorSlider(props: { label: string, min: number, max: number, step: number, value: number, onChange: (v: number) => void, gradient?: string })`**: Custom slider with support for gradient background tracks.

## 4. Business Logic & Workflows 🧠

1.  **Color Sync Workflow:**
    - HEX Change → Use `culori` to convert to `oklch` and `hsl` models.
    - Slider Change → Convert specific model back to HEX → Update main Picker → Re-sync remaining model.
    - Implementation must ensure no circular update loops and high performance during dragging.
2.  **Recent Colors FIFO Logic:**
    - On Color Selection → Check if color exists in array (move to top if yes).
    - If new → Unshift to array.
    - If array length > `maxItems` → Pop the last element.
    - Persist to `localStorage` on every change.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** Color conversion from HEX to Oklch and HSL must match `culori` library outputs within 0.01 precision.
- **TC-2:** Adding a 21st color to Recent Colors must remove the oldest entry.
- **TC-3:** Invalid HEX inputs must be caught by Zod validation and handled without crashing the UI.

### Assertion Strategy
- Use **Vitest** for unit testing color utility conversions.
- Mock `localStorage` to verify hook persistence logic.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional, Technical, "Studio" vibe.
- **Key Elements:**
    - **Font "Space Mono":** Imported via Google Fonts in `App.tsx` or `@import` in `index.css`.
    - **Swatches Tab:** Split into "Recent" (top) and "Base Tokens" (bottom) separated by a `Divider`.
    - **Sliders:** Visual track backgrounds (e.g., Hue slider with rainbow gradient).

## 6. Integration Points 🔗

- **`culori`**: Primary engine for color math.
- **`react-colorful`**: Underlying UI picker for HEX.
- **`localStorage`**: Persistence layer for recent colors.

## 7. Non-Goals & Constraints ⛔

- No support for folder-based swatch management in this task.
- No color spaces beyond HEX, HSL, Oklch.
- **Constraint:** `StudioColorPicker` component logic must not exceed 300 lines (enforce modularization).

## 8. Open Questions ❓

- Should we support direct copy for Oklch/HSL values?
- Does "Space Mono" need a specific monospaced fallback stack?

---
