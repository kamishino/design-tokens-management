# 🔨 BUILD PLAN: Oklch Studio & Gamut Guardian

**ID:** 008
**Type:** BUILD
**Slug:** oklch-studio-gamut-guardian
**Parent:** 008-S2-SPEC-oklch-studio-gamut-guardian.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/utils/colors.ts`: Uses `okhsl` and basic contrast math. Needs refactor to `oklch` and `hsl`.
    - `src/components/playground/panels/StudioColorPicker.tsx`: Only has Okhsl sliders. Needs Tabs and HSL support.
    - `src/components/playground/FloatingLab.tsx`: Contains the Popover logic that needs fixing.
- **Dependencies:** `culori` is installed. `react-colorful` is installed.
- **Risks:** 
    - Chakra UI v3 positioning can be tricky with `fixed` parents.
    - Oklch to sRGB conversion can produce "invisible" changes if not mapped correctly.

## 1. Logic & Math Phase (TDD) 🧠

- [ ] **Task 1.1: Refactor Color Utils**
  - **File:** `src/utils/colors.ts`
  - **Action:** 
    - Replace `okhsl` with `oklch` and `hsl` converters.
    - Add `inGamut(color)` and `toGamut(color)` logic using `culori`.
    - Refine APCA calculation.
  - **Verification:** Unit tests pass.

- [ ] **Task 1.2: Update Color Tests**
  - **File:** `src/utils/colors.test.ts`
  - **Action:** Add test cases for Oklch conversion, HSL conversion, and Gamut check.
  - **Verification:** `npm test src/utils/colors.test.ts` passes.

## 2. Studio Color Panel Phase (Dual Sliders) 🎨

- [ ] **Task 2.1: Implement Oklch/Hsl Tabs**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** 
    - Wrap sliders in `Tabs.Root`.
    - Tab 1: Oklch (L, C, h).
    - Tab 2: HSL (H, S, L).
  - **Verification:** User can switch between slider sets.

- [ ] **Task 2.2: Add Gamut Warning & Mapping**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** 
    - Show ⚠️ icon if `inGamut` is false.
    - Display "Clamped HEX" next to raw values.
  - **Verification:** Neon colors trigger the warning.

## 3. Integration & UI Fix Phase 🧩

- [ ] **Task 3.1: Fix Popover Positioning**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:** 
    - Use `Popover.Positioner` inside `Portal`.
    - Set `positioning={{ placement: "top", gutter: 12 }}`.
    - Add `offset` to ensure it doesn't touch the bar.
  - **Verification:** Clicking "Primary" opens picker above the bar without increasing page height.

- [ ] **Task 3.2: Sync All Channels**
  - **Action:** Ensure HEX input, Oklch sliders, and HSL sliders stay in sync.
  - **Verification:** Changing HSL updates Oklch visual state and vice-versa.

## 4. Verification Phase ✅

- [ ] **Task 4.1: Final Build Check**
  - **Action:** `npm run build`
  - **Verification:** No TS errors or build failures.

- [ ] **Task 4.2: End-to-End Test**
  - **Action:** Pick a perceptually uniform color in Oklch -> Check APCA score -> Apply -> Verify persistence.
