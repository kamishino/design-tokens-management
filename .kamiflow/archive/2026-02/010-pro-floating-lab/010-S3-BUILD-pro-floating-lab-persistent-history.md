# 🔨 BUILD PLAN: Pro Floating Lab & Persistent History

**ID:** 010
**Type:** BUILD
**Slug:** pro-floating-lab-persistent-history
**Parent:** 010-S2-SPEC-pro-floating-lab-persistent-history.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/hooks/useTokenPlayground.ts`: Current volatile state. Needs expansion for History.
    - `src/components/playground/FloatingLab.tsx`: Current 1-channel UI. Needs total overhaul.
    - `tokens/global/base/colors.json` & `scale.json`: Sources for search and selection.
- **Dependencies:** `lodash` (for debounce) might be useful, or use native `setTimeout`.
- **Risks:** 
    - Synchronizing 5 different color pickers with a single history stack.
    - Path resolution for the "Apply" logic when handling 5 tokens at once.

## 1. History & Persistence Phase (TDD) 🧠

- [ ] **Task 1.1: Implement Persistent Hook**
  - **File:** `src/hooks/usePersistentPlayground.ts`
  - **Logic:**
    - State: `history`, `currentIndex`, `overrides`.
    - Methods: `undo()`, `redo()`, `update()`.
    - Side Effect: Sync to `localStorage`.
  - **Verification:** Unit tests for history navigation pass.

- [ ] **Task 1.2: Add History Tests**
  - **File:** `src/hooks/usePersistentPlayground.test.ts`
  - **Action:** Test "push -> undo -> redo" and "refresh persistence".
  - **Verification:** `npm test` passes.

## 2. Floating Bar UI Overhaul 🎨

- [ ] **Task 2.1: Implement 5-Channel Semantic Strip**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:**
    - Map: Primary, Secondary, Accent, Text, Background to their variables.
    - Create a reusable `SemanticTrigger` component.
  - **Verification:** 5 color dots appear on the bar.

- [ ] **Task 2.2: Add Undo/Redo/Apply Layout**
  - **Action:** Align UI: `[Undo] [Redo] | [5 Colors] | [Scale v] | [Apply]`.
  - **Verification:** Layout matches the user's request.

## 3. Data-Driven Panels Phase 💾

- [ ] **Task 3.1: Swatch Lab Component**
  - **File:** `src/components/playground/panels/SwatchLab.tsx`
  - **Logic:** Parse `colors.json`, implement search filter, grid display.
  - **Verification:** Typing "emerald" shows all emerald shades.

- [ ] **Task 3.2: Type Scale Selector**
  - **File:** `src/components/playground/panels/TypeScaleSelector.tsx`
  - **Logic:** Parse `scale.json`, dropdown to update `--typographyConfigScaleRatio`.
  - **Verification:** Selecting "phi" updates the ratio to 1.618.

- [ ] **Task 3.3: Integrate SwatchLab to StudioColorPicker**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** Add a "Swatches" tab alongside Oklch and HSL.
  - **Verification:** User can pick from Base colors instead of just manual slider.

## 4. Final Integration & Polish 🧩

- [ ] **Task 4.1: Multi-Token Sync**
  - **Action:** Update the "Apply" logic to send all 5 semantic tokens to the backend bridge.
  - **Verification:** All 5 colors are saved to `overrides.json`.

- [ ] **Task 4.2: Keyboard Shortcuts**
  - **Action:** Add `addEventListener` for `keydown` (Ctrl+Z, Ctrl+Y).
  - **Verification:** Designer can undo with keyboard.

## 5. Verification Phase ✅

- [ ] **Task 5.1: Regression Test**
  - **Action:** Ensure Google Fonts and Spacing still work alongside the new history system.
  - **Verification:** Full playground functionality is preserved.
