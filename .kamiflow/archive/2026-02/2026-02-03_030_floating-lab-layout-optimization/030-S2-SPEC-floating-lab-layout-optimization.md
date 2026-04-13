# 📋 SPEC: FloatingLab Layout Optimization

**ID:** 030
**Type:** SPEC
**Slug:** floating-lab-layout-optimization
**Status:** DRAFT
**Reference:** `030-S1-IDEA-floating-lab-layout-optimization.md`

---

## 1. Overview 🎯

Refactor the `FloatingLab` component to improve usability by removing rigid width constraints and regrouping controls into logical semantic zones (History, Colors, Typography, Validation, Actions). This ensures the UI scales gracefully and related tools (like Font and Type Scale) are visually connected.

## 2. User Stories 👤

- **As a Designer,** I want the toolbar to expand to fit all tools so I don't feel cramped.
- **As a Developer,** I want font and type scale controls to be adjacent so I can adjust typography holistically.
- **As a User,** I want clear visual separation between "Colors" and "Typography" tools.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Layout Structure (Visual Schema)

The component will be structured as a single horizontal toolbar with 5 distinct zones, separated by vertical dividers.

```
[Container: Fixed Bottom, Fit Content, Glassmorphism]
  └─ [HStack: Main Layout]
       ├─ [Group 1: History] (Undo/Redo)
       ├─ [Divider]
       ├─ [Group 2: Colors] (5 Semantic Channels)
       ├─ [Divider]
       ├─ [Group 3: Typography]
       │    ├─ [TypeScaleSelector]
       │    └─ [FontExplorer Trigger] (Moved from right)
       ├─ [Divider]
       ├─ [Group 4: Validation]
       │    └─ [Contrast Badges] (WCAG + APCA)
       ├─ [Spacer] (Flexible)
       └─ [Group 5: Actions]
            └─ [Apply Button]
```

### 3.2 Component Props (Unchanged)

The `FloatingLabProps` interface remains unchanged as this is a purely presentational refactor.

## 4. Technical Logic ⚙️

### 4.1 Responsive Container
- **Remove:** `w="auto"`, `minW="850px"`
- **Add:** `w="fit-content"`, `maxW="95vw"`, `minW="0"` (allow flex shrinkage if needed, though unlikely with `fit-content`).
- **Padding:** Increase horizontal padding (`px={6}`) for a more spacious feel.

### 4.2 Grouping Logic
- **Typography Group:** Create a specific `HStack` wrapper for `TypeScaleSelector` and the `FontExplorer` Popover.
- **Validation Group:** Isolate the Contrast Badge stack.
- **Dividers:** Insert `Box` dividers (1px width, gray.200) between the 5 groups.

## 5. Acceptance Criteria ✅

- [ ] Container width adapts to content (no fixed 850px).
- [ ] Font Picker button is located immediately to the right of Type Scale Selector.
- [ ] A vertical divider separates the Colors group from the Typography group.
- [ ] A vertical divider separates the Typography group from the Validation (Contrast) group.
- [ ] Apply button is anchored to the far right.
- [ ] All existing functionality (Undo/Redo, Color Picking, Saving) remains intact.

## 6. Implementation Plan 🚀

1.  **Refactor `FloatingLab.tsx`:**
    - Update container `Box` styles (`w`, `minW`, `maxW`, `px`).
    - Reorganize the children of the main `HStack`.
    - Create semantic `HStack` wrappers for Typography and Validation.
    - Move `FontExplorer` logic/UI from the right side to the Typography group.
    - Add separators between new groups.
