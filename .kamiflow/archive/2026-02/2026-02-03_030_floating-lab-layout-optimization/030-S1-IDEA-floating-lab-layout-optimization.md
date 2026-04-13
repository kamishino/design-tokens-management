# 💡 IDEA: FloatingLab Layout Optimization

**ID:** 030
**Type:** IDEA
**Slug:** floating-lab-layout-optimization
**Status:** APPROVED
**Chosen Option:** Option B (Refined - No Rename)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/playground/FloatingLab.tsx` (exists, read)
- `src/App.tsx` (verified import)

⚠️ **Assumptions Made:**
- "Float Bar" mentioned by user maps to `FloatingLab`.
- User decided to KEEP the name `FloatingLab` despite initial request to verify naming.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Optimize the `FloatingLab` component to solve spacing constraints and improve logical grouping. The current fixed width (`850px`) cuts off content, and the control organization is disjointed. We will refactor the internal layout into distinct semantic zones (History, Colors, Typography, Actions) and implement a responsive container strategy that breathes.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current `HStack` layout is too rigid. Controls are packed without clear hierarchy. The [Font] button is isolated from other typography controls, breaking the mental model.
- **Why Option B (Modified)?** It addresses the "cramped" feeling by optimizing the container width and regrouping elements logically, without the overhead of renaming the entire component tree (which the user opted out of).

## 3. Core Problem 🚩

1.  **Width Constraint:** Fixed `minW="850px"` is insufficient for the growing number of controls.
2.  **Logical Disconnect:** Font picker is far away from Type Scale.
3.  **Visual Clutter:** Lack of clear separation between different functional groups.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Responsive Container** | Must Have | Change to `fit-content` with sensible max-width and better padding. |
| **Semantic Grouping** | Must Have | Group: History | Colors | Typography (Scale + Font) | Actions. |
| **Relocate Font Picker** | Must Have | Move `FontExplorer` trigger next to `TypeScaleSelector`. |
| **Divider Logic** | Should Have | Use visual dividers between semantic groups only. |

## 5. Technical Approach 🏗️

1.  **Layout Strategy:**
    - Container: `position="fixed"`, `bottom="8"`, `w="auto"`, `maxW="95vw"`.
    - Content: Single `HStack` with specific gaps.
    - Groups: Wrap logical sections in `HStack` with internal spacing.

2.  **New Grouping:**
    - **Group 1 (History):** Undo/Redo.
    - **Group 2 (Colors):** 5 Semantic Channels.
    - **Group 3 (Typography):** TypeScale + Font Picker (moved here).
    - **Group 4 (Validation):** Contrast Badges.
    - **Group 5 (Global Actions):** Apply Button.

## 6. Success Criteria ✅

- [ ] `FloatingLab` expands to fit content without horizontal scroll or clipping.
- [ ] Font Picker is adjacent to Type Scale Selector.
- [ ] Visual separation between Colors and Typography is clear.
- [ ] Apply button is distinct at the far right.

## 7. Estimated Timeline ⏳

0.5 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/030-S1-IDEA-floating-lab-layout-optimization.md` to create detailed specification.
