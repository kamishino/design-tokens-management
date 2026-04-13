# 💡 IDEA: High-Performance Studio Overhaul

**ID:** 011
**Type:** IDEA
**Slug:** high-performance-studio-overhaul
**Status:** APPROVED
**Chosen Option:** Option B (The Insightful Studio) + Web Worker Optimization

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/playground/FloatingLab.tsx` (Target for UI cleanup and HEX/Contrast integration).
    - `src/components/playground/panels/StudioColorPicker.tsx` (Target for Lazy Mounting and Suggestion Engine).
    - `src/utils/colors.ts` (Logic to be moved to Web Worker).
    - `package.json` (Vite version verified for Worker support).

- **✅ Tech Stack Confirmation:**
    - **UI Library:** Chakra UI v3 (Missing snippets confirmed).
    - **Optimization:** Native Web Workers (Vite integrated).
    - **Intelligence:** Contrast-based suggestion logic.

- **⚠️ Assumptions & Risks:**
    - **Risk:** `npx @chakra-ui/cli snippet add` might require manual interaction in some environments.
    - **Mitigation:** I will use the `--yes` flag or manually create essential components if the CLI fails.
    - **Risk:** Moving logic to Web Worker adds asynchronous complexity to color state updates.
    - **Mitigation:** Implement a clear `request/response` pattern for color processing.

---

## 1. The Vision 👁️

Transform the **Floating Lab** into a lightning-fast, high-fidelity Design Studio. We will eliminate the current "heavy" feel by offloading color math to a background **Web Worker** and using **Lazy Rendering** for complex UI panels. The interface will be polished with standard **Chakra UI Snippets** and enhanced with a **Contrast Intelligence Engine** that proactively suggests the best swatches from your design system base, ensuring every design choice is both beautiful and accessible.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Popovers feel heavy due to simultaneous rendering of complex pickers. UI lacks standard styling (missing snippets). User wants clear contrast feedback and smart suggestions. Spacing UI is redundant and will be removed.
- **Why this approach?** Combining Option B's smart features with the Web Worker from Option C directly addresses the performance bottlenecks while providing the professional design guidance needed for a high-quality system.

## 3. Core Problem 🚩

- **Performance Lag:** Main thread blocking during color pick/math causes "heavy" UI feel.
- **Visual Inconsistency:** Raw Chakra v3 components without snippets look unstyled and unprofessional.
- **Manual Discovery:** Finding the "perfect" accessible color from hundreds of base swatches is currently a manual, error-prone task.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Chakra Snippets** | **Must Have** | Install standard UI components (Button, Input, Popover, Switch, Slider). |
| **Lazy Studio Panels** | **Must Have** | Panels only mount/render when clicked, significantly reducing initial load. |
| **Color Web Worker** | **Must Have** | Move Oklch/HSL/Contrast math to a background thread for 60fps interaction. |
| **Contrast Pro Dashboard**| **Must Have** | HEX Code and WCAG/APCA ratings visible directly on the Floating Bar. |
| **Smart Swatch Finder** | **Must Have** | Suggest Top 3 base swatches with best contrast for current Text/BG. |
| **Visual Diff (B)** | **Should Have** | Side-by-side view of "Current" vs "New" color during editing. |
| **Undo/Redo Clarity** | **Must Have** | Clear, styled buttons for history navigation. |

## 5. Technical Approach 🏗️

1.  **UI Foundation:** Run `npx @chakra-ui/cli snippet add` to populate `src/components/ui/`.
2.  **Multithreading:** Create `src/workers/color-worker.ts` to handle `culori` operations.
3.  **Optimization:** Wrap `StudioColorPicker` in `React.memo` and use `lazy` mounting for popover content.
4.  **Intelligence:** Implement `findBestContrast(currentColor, baseSwatches)` utility.
5.  **UI Refactor:** Remove Spacing slider; expand the "Contrast Badge Stack" on the main bar.

## 6. Success Criteria ✅

- [ ] Popover opens instantly (< 100ms visual delay).
- [ ] Color sliders maintain 60fps during rapid movement.
- [ ] Dashboard components (Input, Dropdown) have consistent, professional Chakra styling.
- [ ] Users see "Recommended Swatches" when contrast is below target.

## 7. Estimated Timeline ⏳

2 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/011-S1-IDEA-high-performance-studio-overhaul.md` to create detailed specification.
