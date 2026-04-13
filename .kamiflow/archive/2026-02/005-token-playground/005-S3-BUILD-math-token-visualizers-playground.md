# 🔨 BUILD PLAN: Math-based Token Visualizers & Playground

**ID:** 005
**Type:** BUILD
**Slug:** math-token-visualizers-playground
**Parent:** 005-S2-SPEC-math-token-visualizers-playground.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/TokenViewer.tsx`: Contains the current color grid logic. Needs to be split into modules.
    - `src/hooks/useTokenLoader.ts`: Loads external CSS. We need a new hook for *overriding* variables.
- **Dependencies:** `@chakra-ui/react` is already installed.
- **Risks:** Directly manipulating `:root` variables via JS can sometimes lead to unexpected layout shifts if not handled carefully in `useEffect`.

## 1. Core Infrastructure Phase 🛠️

- [ ] **Task 1.1: Create Playground Hook**
  - **File:** `src/hooks/useTokenPlayground.ts`
  - **Logic:**
    - `useState` for overrides object.
    - `useEffect` to inject/update `<style id="token-playground">`.
    - Functions: `updateOverride`, `resetOverrides`.
  - **Verification:** Manually calling `updateOverride` from console changes a color variable on screen.

- [ ] **Task 1.2: Modular Folder Structure**
  - **Action:** Create `src/components/visualizers/` directory.
  - **Verification:** Folder exists.

## 2. Typography Phase ✍️

- [ ] **Task 2.1: Typography Visualizer Component**
  - **File:** `src/components/visualizers/TypographyVisualizer.tsx`
  - **Logic:**
    - Read `--fontSizeScaleX` variables.
    - Display a table: Step | Variable Name | Calculated Value | Preview Text.
    - Add Sliders for `Base Size` and `Scale Ratio`.
  - **Verification:** Moving sliders updates the "Calculated Value" in the table.

## 3. Layout Phase 📐

- [ ] **Task 3.1: Grid Layout Visualizer**
  - **File:** `src/components/visualizers/GridLayoutVisualizer.tsx`
  - **Logic:**
    - Display a 12-column mock container.
    - Add sliders for `Gutter` and `Container Width`.
    - Toggle for "Global Overlay".
  - **Verification:** Toggling overlay shows red columns over the whole app.

## 4. Integration Phase 🧩

- [ ] **Task 4.1: Refactor TokenViewer**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:**
    - Introduce `Tabs` component.
    - Move Color logic to `ColorVisualizer.tsx` (optional but recommended) or keep as first tab.
    - Mount `TypographyVisualizer` and `GridLayoutVisualizer`.
  - **Verification:** Tabs switch correctly and preserve playground state.

- [ ] **Task 4.2: Reset & Tools Bar**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Add a persistent header with a "Reset Playground" button.
  - **Verification:** Button clears all temporary overrides.

## 5. Verification Phase ✅

- [ ] **Task 5.1: Final Smoke Test**
  - **Action:** Change Typography Ratio to 1.618 -> Verify UI reflects the change -> Change Grid Gutter -> Toggle Overlay -> Hit Reset.
  - **Verification:** All visual changes occur in real-time and reset correctly.
