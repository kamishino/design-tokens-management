# 🏭 SPECIFICATION: Professional Design Panels & Font Sync

**ID:** 007
**Type:** SPEC
**Slug:** pro-design-panels-font-sync
**Parent:** 007-S1-IDEA-pro-design-panels-font-sync.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Engine with real-time sync and specialized Design UI.
- **Core Painkiller:** designers need advanced visual controls (Okhsl, Font Previews) that go beyond standard browser inputs to build high-quality design systems.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want a **Studio-grade Color Picker** so that I can fine-tune colors using HEX, HSL, or Okhsl spaces with a visual canvas.
  - _Acceptance:_ The Color Panel includes a visual area picker (`react-colorful`) and numeric/slider inputs for Okhsl.
- **Story:** As a **UI/UX Designer**, I want to **browse Google Fonts** and see how they look on my project before applying.
  - _Acceptance:_ The Font Explorer displays font names in their own typeface and injects the selected font into the live dashboard.
- **Story:** As a **Design System Lead**, I want the system to **prepend new fonts** to the existing stack so that **fallbacks are never lost**.
  - _Acceptance:_ If current token is `sans-serif` and I select `Inter`, the result becomes `Inter, sans-serif`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Font Metadata (Google Fonts)
export interface FontOption {
  family: string;
  variants: string[];
  subsets: string[];
  category: 'serif' | 'sans-serif' | 'display' | 'handwriting' | 'monospace';
}

// 2. Color State Model (Okhsl focused)
export interface OkhslColor {
  h: number; // 0-360
  s: number; // 0-1
  l: number; // 0-1
}

// 3. Font Stack Manipulation Logic
/ Logic: (newFont: string, existingStack: string) => string
/ e.g. ("Inter", "-apple-system, BlinkMacSystemFont, sans-serif") 
/ => "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `StudioColorPicker`
  - Props: `color: string`, `onChange: (hex: string) => void`
- **Component:** `FontExplorer`
  - Props: `onSelect: (family: string) => void`, `currentStack: string`
- **Hook:** `useGoogleFonts()`
  - Fetches top 100 fonts or uses a curated static list for speed.
- **Utility:** `prependFont(newFont: string, existingStack: string): string`
  - Ensures no duplicates and clean comma separation.

## 4. Business Logic & Workflows 🧠

1.  **Okhsl Integration:**
    - `react-colorful` provides HEX state.
    - `culori` converts HEX -> Okhsl for the sliders.
    - Moving Okhsl sliders converts back to HEX -> updates `react-colorful` -> updates `TokenPlayground`.

2.  **Font Discovery Workflow:**
    - UI fetches font list (or loads from `src/data/fonts.json`).
    - User searches -> list filters.
    - Hover/Click triggers dynamic `<link>` injection: `https://fonts.googleapis.com/css2?family=[SelectedFamily]:wght@400;700&display=swap`.

3.  **Smart Sync (Apply to Project):**
    - The `SaveTokenRequest` will now include the prepended font stack for `fontFamily` tokens.
    - Example: `{ "fontFamily.base": { "$value": "Montserrat, var(--fontFamilyBase)", "$type": "fontFamily" } }`.
    - *Note:* We use `var(--fontFamilyBase)` or the literal fallback string. Prepending the literal string is safer for cross-project compatibility.

4.  **Panel Transitions:**
    - Use `AnimatePresence` and `motion.div` for "Pop-up" panels from the Floating Bar.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Prepend Font:** `prependFont("Inter", "sans-serif")` -> `"Inter, sans-serif"`.
- **TC-2: Duplicate Prepend:** `prependFont("Inter", "Inter, sans-serif")` -> `"Inter, sans-serif"` (no double Inter).
- **TC-3: Okhsl Sync:** Adjusting 'L' in Okhsl panel -> HEX updates -> UI background updates.

### Assertion Strategy
- **Unit Tests:** ViTest for `prependFont` and color conversion bridges.
- **Manual Smoke Test:** Verify Google Font loads in Network tab when selected.

## 5. UI/UX Specifications 🎨

- **Floating Bar Refactor:**
    - 4 main triggers: `Primary Color`, `Text Color`, `Font Family`, `Spacing`.
    - Each trigger opens a **Studio Panel** (floating above the bar).
- **Font Explorer:** Grid of font previews with "Type something..." input to see custom text in that font.

## 6. Integration Points 🔗

- **react-colorful:** Core color picker logic.
- **Google Fonts API:** Dynamic typeface delivery.
- **culori:** Perpetual color space conversion.

## 7. Non-Goals & Constraints ⛔

- **No Font Uploads:** Only Google Fonts for now.
- **No Variable Fonts support:** Focus on standard weights (400, 700).

## 8. Open Questions ❓

- Should we include local fonts in the search?
    - *Decision:* No, only Google Fonts to ensure availability for all users of the SSOT.
