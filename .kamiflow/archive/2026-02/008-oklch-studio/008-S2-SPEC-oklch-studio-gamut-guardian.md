# 🏭 SPECIFICATION: Oklch Studio & Gamut Guardian

**ID:** 008
**Type:** SPEC
**Slug:** oklch-studio-gamut-guardian
**Parent:** 008-S1-IDEA-oklch-studio-gamut-guardian.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Engine with real-time sync and specialized Design UI.
- **Core Painkiller:** Ensuring that colors created in Oklch are actually renderable in standard sRGB environments and providing professional-grade accessibility audits (WCAG 2.1 + APCA).

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **switch between Oklch and HSL sliders** so that I can compare perceptual lightness with traditional color math.
  - _Acceptance:_ The Studio Color Panel includes two dedicated sets of sliders: H, S, L (traditional) and L, C, h (Oklch).
- **Story:** As a **UI Developer**, I want the **Popover to appear above the click target** without increasing the page height or causing scrollbars.
  - _Acceptance:_ The Popover uses absolute positioning within a portal and correctly calculates its offset relative to the Floating Bar.
- **Story:** As a **Design System Lead**, I want to be **warned if a color is outside the sRGB gamut** so that I don't accidentally ship "neon" colors that break on standard monitors.
  - _Acceptance:_ An "Out of Gamut" badge appears when the current Oklch color cannot be accurately represented in HEX.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Oklch Color Model
export interface OklchColor {
  l: number; // 0 to 1
  c: number; // 0 to 0.4
  h: number; // 0 to 360
}

// 2. Hsl Color Model
export interface HslColor {
  h: number; // 0 to 360
  s: number; // 0 to 100
  l: number; // 0 to 100
}

// 3. Gamut Info Model
export interface GamutInfo {
  inGamut: boolean;
  mappedHex: string; // The nearest sRGB safe color
}

// 4. Enhanced Contrast Result (Dual Stack)
export interface DualContrastResult {
  wcag21: number;
  apca: number;
  wcagStatus: 'fail' | 'aa' | 'aaa';
  apcaStatus: 'fail' | 'bronze' | 'silver' | 'gold'; // Simplified APCA levels
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `isOutofGamut(color: OklchColor): boolean`
  - *Logic:* Uses `culori.inGamut('rgb')`.
- **Function:** `mapToRGB(color: OklchColor): string`
  - *Logic:* Uses `culori.toGamut('rgb')` to find the nearest HEX.
- **Component:** `OklchSliders(color: OklchColor, onChange: (c: OklchColor) => void)`
- **Component:** `HslSliders(color: HslColor, onChange: (c: HslColor) => void)`
- **Hook:** `usePositionedPopover()`
  - *Logic:* Manages Chakra v3 Popover positioning specifically for fixed-container triggers.

## 4. Business Logic & Workflows 🧠

1.  **Dual-Slider Sync Logic:**
    - State is held in a central HEX value.
    - When Oklch sliders move: Oklch -> HEX -> Update state.
    - When HSL sliders move: HSL -> HEX -> Update state.
    - The "other" set of sliders updates its visual position based on the new HEX.

2.  **Gamut Mapping Workflow:**
    - On every slider change, check `inGamut`.
    - If `false`, display warning badge.
    - The "HEX" input and "Apply" button always use the `mappedHex` (clamped to sRGB) to prevent CSS breakage.

3.  **Contrast Computation:**
    - Refine the APCA formula to use the actual Lc (Lightness contrast) coefficients.
    - Map scores to accessibility tiers (e.g. Lc 60+ for body text).

4.  **UI Fix (Popover):**
    - Move `Popover.Content` into a `Portal`.
    - Set `positioning={{ placement: "top", gutter: 12, offset: { mainAxis: 10 } }}`.
    - Ensure `FloatingLab` container has `pointer-events: none` on the root Box and `pointer-events: auto` only on the bar itself to prevent hit-area issues.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Gamut Detection:** Input Oklch(0.9, 0.3, 100) -> Should return `inGamut: false`.
- **TC-2: Gamut Mapping:** Input Oklch(0.9, 0.3, 100) -> Returns a valid sRGB HEX that is visually "close".
- **TC-3: HSL Conversion:** Input HSL(0, 100, 50) -> Returns `#FF0000`.

### Assertion Strategy
- **Unit Tests:** ViTest for gamut mapping and contrast status mapping.
- **Visual Check:** Verify Popover does not cause horizontal or vertical scrolling when opened.

## 5. UI/UX Specifications 🎨

- **Studio Panel Layout:**
    - Tab 1: Oklch Sliders (L, C, h).
    - Tab 2: HSL Sliders (H, S, L).
    - Footer: Contrast Badges + Gamut Warning.
- **Gamut Warning:** A small amber triangle icon ⚠️ with tooltip: "This color is outside the sRGB gamut and will be clamped."

## 6. Integration Points 🔗

- **culori:** Core math engine for `toGamut` and `inGamut`.
- **Chakra UI v3:** Popover and Slider primitives.

## 7. Non-Goals & Constraints ⛔

- **No P3 Support:** We are targeting sRGB for now as it is the safest common denominator.
- **No Palette Generation:** Focus on single color manipulation only.

## 8. Open Questions ❓

- Should we show the "Clamped HEX" value next to the Oklch value?
    - *Decision:* Yes, it helps users understand that the color they see on screen (if their monitor is high-gamut) might not be what users on standard screens see.
