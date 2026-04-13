# 🔨 BUILD PLAN: Professional Design Panels & Font Sync

**ID:** 007
**Type:** BUILD
**Slug:** pro-design-panels-font-sync
**Parent:** 007-S2-SPEC-pro-design-panels-font-sync.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/playground/FloatingLab.tsx` (Current implementation).
    - `src/utils/colors.ts` (Existing color logic).
- **Dependencies:** Need `react-colorful`. `framer-motion` is already available.
- **Risks:** Dynamically loading many fonts can trigger many network requests. Mitigation: Only load the CSS for the hovered/selected font.

## 1. Setup & Logic Phase (TDD) 🛠️

- [ ] **Task 1.1: Install Dependencies**
  - **Action:** `npm install react-colorful`
  - **Verification:** `npm list react-colorful`

- [ ] **Task 1.2: Implement Font Stack Logic (TDD)**
  - **File:** `src/utils/fonts.ts` and `src/utils/fonts.test.ts`
  - **Logic:** `prependFont` function with duplicate detection.
  - **Verification:** `npm test` passes.

- [ ] **Task 1.3: Data Preparation**
  - **File:** `src/data/google-fonts.json`
  - **Action:** Create a curated list of the top 50-100 Google Font families.
  - **Verification:** File is valid JSON.

## 2. Studio Color Panel Phase 🎨

- [ ] **Task 2.1: Create StudioColorPicker Component**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Logic:**
    - Use `HexColorPicker` from `react-colorful`.
    - Add Okhsl sliders using `culori` conversion.
    - Add HEX string input.
  - **Verification:** Slider movement updates the parent color state.

- [ ] **Task 2.2: Add Contrast Indicator**
  - **Action:** Integrate `getContrastMetrics` into the picker UI.
  - **Verification:** Scores update as user picks colors.

## 3. Font Explorer Phase ✍️

- [ ] **Task 3.1: Create FontExplorer Component**
  - **File:** `src/components/playground/panels/FontExplorer.tsx`
  - **Logic:**
    - Searchable list of fonts.
    - Hover/Select triggers `<link>` injection.
    - Grid items use inline `fontFamily: family`.
  - **Verification:** Hovering a font name changes its preview typeface.

- [ ] **Task 3.2: Implement Dynamic Loader Hook**
  - **File:** `src/hooks/useGoogleFontLoader.ts`
  - **Action:** Refactor dynamic link injection logic.
  - **Verification:** Network tab shows new font files loading.

## 4. Integration & UI Polish 🧩

- [ ] **Task 4.1: Refactor Floating Bar**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:**
    - Replace native inputs with Chakra `Popover` containing the new panels.
    - Add `AnimatePresence` for smooth transitions.
  - **Verification:** UI matches the "Studio" look and feel.

- [ ] **Task 4.2: Final Persistence Link**
  - **Action:** Connect "Apply" button to the new font stack logic.
  - **Verification:** Permanently saving a font updates the JSON with the prepended stack.

## 5. Verification Phase ✅

- [ ] **Task 5.1: Performance Audit**
  - **Action:** Browse through 50 fonts quickly.
  - **Verification:** No major UI lag or memory leaks.
