# 💡 IDEA: UI Simplification & Unified Tuning Controls

**ID:** 092
**Type:** IDEA
**Slug:** ui-simplification-unification
**Status:** APPROVED
**Chosen Option:** Option B (Unified Actions)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/TokenViewer.tsx` (Contains Lab toggle and Reset button)
- `src/components/studio/StudioView.tsx` (Contains View Documentation button)
- `src/components/playground/FloatingLab.tsx` (Target for Reset button relocation)

✅ Functions Verified: 
- `TokenViewer.tsx` header buttons (Lines 348-372) are confirmed redundant.
- `StudioView.tsx` toolbar (Lines 165-167) contains the docs button.
- `FloatingLab.tsx` handles "Apply" but currently lacks "Reset".

⚠️ Assumptions Made: 
- Moving "Reset" to the Floating Lab is the most logical place since it acts upon the overrides managed by the Lab.
- Removing the documentation button from the Studio header is acceptable as it's accessible via the Activity Bar or Docs mode.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Streamline the Design Token Manager by stripping away redundant UI elements and consolidating all "Design Tuning" controls (Undo, Redo, Reset, Apply) into the unified Floating Lab. This clarifies the "Explorer" as a navigation tool and the "Studio" as the workspace.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user identified that the Explorer header was cluttered with buttons that either logically belong inside the tuning workspace (Reset) or are redundant given the new integrated Studio flow (Lab toggle).
- **Why this option?** Option B ensures that the "Reset" functionality remains accessible where it's needed most (next to the Tuning sliders) and ensures the main Explorer interface stays focused on file browsing.

## 3. Core Problem 🚩

- Explorer Header is cluttered with low-frequency or misplaced actions.
- "Reset" is disconnected from the Lab controls.
- "View Documentation" is redundant in the Studio toolbar.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Header Cleanup** | Must Have | Remove Reset, Flask Icon, and Docs buttons from headers. |
| **Relocated Reset** | Must Have | Add "Reset" button next to "Apply" in the Floating Lab. |
| **State Sync** | Must Have | Ensure the Lab's Reset button is disabled if no overrides exist. |
| **Studio Focus** | Should Have | Ensure the Studio header only contains "Project", "Template", and "Inspect". |

## 5. Technical Approach 🏗️

- **TokenViewer.tsx**: Remove the `IconButton` (Flask) and the `Reset` button from the JSX.
- **StudioView.tsx**: Remove the `View Documentation` button from the toolbar.
- **FloatingLab.tsx**: 
    - Add `onReset` and `hasOverrides` to props.
    - Insert a "Reset" button in the actions group (Group 5).
- **App.tsx**: Pass the `resetOverrides` and `Object.keys(overrides).length > 0` logic to the `FloatingLab` instance.

## 6. Success Criteria ✅

- [ ] Explorer Header only shows "Active Project", "View/Manage" tabs, and "Studio" button.
- [ ] Floating Lab has a "Reset" button next to "Apply".
- [ ] Reset button correctly clears all browser RAM overrides.
- [ ] Studio Header is cleaner without the "Docs" button.

## 7. Estimated Timeline ⏳

- 30 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/092-S1-IDEA-ui-simplification-unification.md` to create detailed specification.
