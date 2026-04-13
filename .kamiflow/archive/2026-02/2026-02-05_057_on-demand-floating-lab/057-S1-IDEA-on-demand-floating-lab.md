# 💡 IDEA: On-Demand Floating Lab Visibility

**ID:** 057
**Type:** IDEA
**Slug:** on-demand-floating-lab
**Status:** APPROVED
**Chosen Option:** Option B (The On-Demand Lab)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/App.tsx`: Controls the global rendering of `FloatingLab`.
- `src/components/TokenViewer.tsx`: Contains the header where the toggle button should live.

✅ **Functions Verified:**
- `App.tsx` rendering logic: Currently renders `FloatingLab` if `viewMode !== 'docs'`.

✅ **Dependencies Verified:**
- `react-icons/lu`: For the lab toggle icon (e.g., `LuFlaskConical`).

⚠️ **Assumptions Made:**
- The Floating Lab is mostly intended for "Full Page" validation in Studio, hence auto-showing there.
- In Explorer, it should be an "Opt-in" tool to keep the data grid distraction-free.

Status: ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Clean up the Main Page (Explorer) by hiding the Floating Bar by default, as it currently doesn't apply styles to the inspection grid. We will move the Lab into an "On-Demand" mode where it auto-appears in the Studio View but requires a manual toggle in the Explorer View, providing a focused experience for both documentation and design validation.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You noted that the Floating Bar feels ineffective in the Main Page because it doesn't apply styles there. However, you want to keep an access point in case a quick test is needed.
- **Why this option?** Option B balances aesthetic minimalism with utility. It eliminates the "broken" feel of a persistent unused bar while keeping the power user features just one click away.

## 3. Core Problem 🚩

- **Visual Clutter:** The Floating Bar obscures the bottom of the Token Table in the Main Page.
- **Broken UX Expectations:** Changing values in the bar doesn't update the Table UI, leading to user confusion.
- **Lack of Context:** The Lab is a "Design Tool," while the Explorer is an "Inspection Tool." They serve different intents.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Visibility State** | Must Have | New `showLab` boolean in `App.tsx`. |
| **Studio Auto-Show** | Must Have | Force `FloatingLab` visibility when `viewMode === 'studio'`. |
| **Explorer Header Toggle** | Must Have | Add a "Lab" button/icon to the `TokenViewer` header. |
| **Persistence** | Should Have | Remember the `showLab` preference in `localStorage`. |

## 5. Technical Approach 🏗️

1. **State Lift:** Add `showLab` and `setShowLab` to `App.tsx`.
2. **Prop Drilling:** Pass `showLab` and `onToggleLab` down to `TokenViewer`.
3. **UI Integration:** Place an `IconButton` (using `LuFlaskConical`) in the `TokenViewer` header cluster (near the Studio button).
4. **Conditional Logic:** Update the `FloatingLab` render condition in `App.tsx`:
   `const isLabVisible = viewMode === 'studio' || (viewMode === 'explorer' && showLab);`

## 6. Success Criteria ✅

- [ ] Floating Lab is hidden when first landing on the Explorer page.
- [ ] Clicking the "Flask" icon in the Explorer header reveals the Lab.
- [ ] Entering "Studio View" automatically shows the Lab regardless of the toggle state.

## 7. Estimated Timeline ⏳

0.5 Days (UI Tweak).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/057-S1-IDEA-on-demand-floating-lab.md` to create detailed specification.
