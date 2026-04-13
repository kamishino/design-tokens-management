# 🔨 BUILD PLAN: High-Performance Studio Overhaul

**ID:** 011
**Type:** BUILD
**Slug:** high-performance-studio-overhaul
**Parent:** 011-S2-SPEC-high-performance-studio-overhaul.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/playground/FloatingLab.tsx`: Primary UI file.
    - `src/utils/colors.ts`: Current color math.
- **Dependencies:** Need to verify `@chakra-ui/cli` is usable.
- **Risks:** 
    - `npx @chakra-ui/cli snippet add` might fail on Windows if not handled correctly.
    - Web Workers require `culori` to be bundled inside the worker file.
- **Cleanup:** Spacing slider needs removal from `FloatingLab.tsx`.

## 1. UI Foundation Phase (Snippets) 🛠️

- [ ] **Task 1.1: Install Chakra Snippets**
  - **Action:** Run `npx @chakra-ui/cli snippet add --yes button input popover slider switch tabs select badge` (Note: select the most common ones).
  - **Verification:** `src/components/ui/` folder contains the new files.

- [ ] **Task 1.2: Global Style Reset**
  - **Action:** Update `main.tsx` to ensure snippets are correctly theme-aware (usually automatic).
  - **Verification:** Standard buttons now have professional Chakra v3 hover/active states.

## 2. Multithreading Phase (Web Worker) 🧠

- [ ] **Task 2.1: Implement Color Web Worker**
  - **File:** `src/workers/color-worker.ts`
  - **Logic:**
    - Import `culori`.
    - Implement `onmessage` listener for `convert`, `contrast`, and `suggest` actions.
  - **Verification:** Unit test sends message and receives data.

- [ ] **Task 2.2: Create useColorWorker Hook**
  - **File:** `src/hooks/useColorWorker.ts`
  - **Logic:**
    - Initialize `new Worker(...)`.
    - Handle Promise-based communication using `msgId`.
  - **Verification:** Hook returns color data correctly.

## 3. Intelligence Phase (Suggestion Engine) 💡

- [ ] **Task 3.1: Contrast Suggestion Algorithm**
  - **File:** `src/utils/suggestions.ts`
  - **Logic:** `findBestContrast(currentColor, baseSwatches, targetRatio)` function.
  - **Verification:** Returns Top 3 swatches from `colors.json` that meet AA standard.

- [ ] **Task 3.2: Integrate Suggestions to UI**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** Add a "Suggestions" row with small clickable color circles.
  - **Verification:** Clicking a suggestion updates the active color.

## 4. Performance & Layout Overhaul 🧩

- [ ] **Task 4.1: Implement Lazy Rendering**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:** Add `lazyMount unmountOnExit` to all `Popover.Root` components.
  - **Verification:** DevTools shows color picker DOM nodes are removed when closed.

- [ ] **Task 4.2: Floating Bar UI Refactor**
  - **Action:**
    - Remove Spacing Slider.
    - Add HEX text next to color dots.
    - Add Contrast status indicator (Badge) to the bar.
    - Replace existing buttons/inputs with snippet versions from `src/components/ui`.
  - **Verification:** Bar looks cleaner and shows more at-a-glance information.

- [ ] **Task 4.3: Visual Diff (Side-by-Side)**
  - **File:** `src/components/playground/panels/StudioColorPicker.tsx`
  - **Action:** Show [Original] and [New] color boxes side-by-side at the top of the panel.
  - **Verification:** Users can see the delta clearly.

## 5. Verification Phase ✅

- [ ] **Task 5.1: Performance Audit**
  - **Action:** Measure Popover opening time.
  - **Verification:** Delay is imperceptible.

- [ ] **Task 5.2: Final Build**
  - **Action:** `npm run build`
  - **Verification:** Success.
