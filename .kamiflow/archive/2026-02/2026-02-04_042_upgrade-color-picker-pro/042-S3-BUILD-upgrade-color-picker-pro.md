# 🔨 BUILD PLAN: Upgrade Color Picker Pro

**ID:** 042
**Type:** BUILD
**Slug:** upgrade-color-picker-pro
**Parent:** 042-S2-SPEC-upgrade-color-picker-pro.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/playground/panels/StudioColorPicker.tsx`: Current size ~145 lines. Tab structure exists but Oklch sliders are disabled/placeholder.
  - `src/utils/colors.ts`: Contains `hexToOklch`, `oklchToHex`, `hexToHsl`, `hslToHex` using `culori`.
  - `src/components/ui/slider.tsx`: Standard Chakra v3 wrapper.
- **Key Discovery:** Core color math is already in `utils`. The main challenge is reactive synchronization between HEX/HSL/Oklch without triggering infinite render loops.
- **Side-Effect Risk:** **Medium** - Potential UI lag during slider dragging if not optimized (debouncing or efficient state updates needed).

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Ensuring precision in coordinate conversion and correct FIFO logic in local storage is critical before UI binding.

---

## 🎯 RISK & STRATEGY

### Risk Score: 12/30 (MEDIUM)

- **Data Loss Risk:** 0 - Pure UI tool, no impact on source JSON unless saved.
- **Breaking Changes:** 4 - Minor prop changes in StudioColorPicker.
- **Blast Radius:** 8 - Directly impacts the core design experience in the Studio.

### ⚡ Execution Strategy

- **Critical Path:** `useColorSync` hook -> Font Import -> Sliders UI -> `useRecentColors` hook -> Swatches UI.
- **Parallel Tracks:** Font import and monospaced text components can be built independently.

---

## 🔨 Implementation Task List

### Phase 1: Foundation & Typography 🧱

- [ ] **Task 1.1: Import Space Mono Font**
  - **Goal:** Make the font available for technical UI.
  - **Files:** `src/App.tsx` or `index.html`
  - **Action:** Add Google Fonts link for "Space Mono" (weights 400, 700).
- [ ] **Task 1.2: Create TechValue Component**
  - **Goal:** Standardized monospaced display for numeric values.
  - **Files:** `src/components/ui/TechValue.tsx` (New)
  - **Action:** Build a small wrapper using `fontFamily="Space Mono"` and a consistent label/value layout.

### Phase 2: Logic & Hooks 🧠

- [ ] **Task 2.1: Implement useColorSync Hook**
  - **Goal:** Centralized state management for color models.
  - **Files:** `src/hooks/useColorSync.ts` (New)
  - **TDD:** `src/hooks/useColorSync.test.ts`
  - **Action:** Use `culori` to sync HEX ↔ HSL ↔ Oklch. Handle slider updates by converting specific channels back to hex.
- [ ] **Task 2.2: Implement useRecentColors Hook**
  - **Goal:** Persistent color history.
  - **Files:** `src/hooks/useRecentColors.ts` (New)
  - **Action:** Logic to manage a `string[]` in `localStorage` with FIFO behavior and duplicate prevention.

### Phase 3: UI Enhancement 🎨

- [ ] **Task 3.1: Refactor StudioColorPicker Sliders**
  - **Goal:** Enable HSL and Oklch control tabs.
  - **Files:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Anchor:** `Tabs.Content value="oklch"`
  - **Action:** 
    - Split into two visual groups: HSL and Oklch.
    - Implement interactive sliders for H, S, L and L, C, H.
    - Use `TechValue` for all labels and inputs.
- [ ] **Task 3.2: Update Swatches Tab**
  - **Goal:** Display history alongside base tokens.
  - **Files:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Anchor:** `Tabs.Content value="swatches"`
  - **Action:** Add a "Recent" section at the top, followed by a `Divider`, then the existing "Base Colors" search/grid.

### Phase 4: Quality Gate & Validation ✨

- [ ] **Task 4.0: Execute Validation Loop** (MANDATORY)
  - **Protocol:** Follow `@.gemini/rules/flow-validation.md`
- [ ] **Task 4.1: Run Lint & Style Check**
- [ ] **Task 4.2: Module Size Validation** (< 300 lines)
  - If `StudioColorPicker.tsx` exceeds 300 lines, extract `ColorSwatches` or `CoordinateSliders` into separate files.
- [ ] **Task 4.3: Git Commit**

---

## 💡 Skill Opportunities
- **Pattern:** LocalStorage Hook (FIFO Queue)
- **Suggested Skill:** `kamiflow-storage-queue`
- **Pattern:** Color Space Synchronization
- **Suggested Skill:** `kamiflow-color-sync`
