# 🏭 SPECIFICATION: Floating Overlays & Component Standardization

**ID:** 020
**Type:** SPEC
**Slug:** floating-overlays-standardization
**Parent:** 020-S1-IDEA-floating-overlays-standardization.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with polished UX.
- **Core Painkiller:** Eliminating layout shifts from overlays and standardizing interactive components.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **IDE menu to float above the content** so that it doesn't push down the accordion items.
  - _Acceptance:_ The Menu content is portalled and uses a fixed positioning strategy.
- **Story:** As a **UI Designer**, I want **all dropdowns to use the same custom style** so that the interface feels cohesive.
  - _Acceptance:_ Native selects in Settings and TypeScale are replaced with Chakra Select components.
- **Story:** As a **Frontend Engineer**, I want **form inputs to have consistent focus states** so that the app feels high-quality.
  - _Acceptance:_ Raw `<input>` tags in the Color Picker are replaced with Chakra `Input` components.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { createListCollection } from "@chakra-ui/react"

// 1. Type Scale Collection
// Generated from scale.json
export interface ScaleItem {
  label: string;
  value: string; // collection requires string values
}

// 2. IDE Collection (Shared)
// Reused from AppSettings or Task 019
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `IdeMenuButton`
  - *Change:* Update `MenuRoot` props.
- **Component:** `SettingsModal`
  - *Change:* Replace `NativeSelectField` with `SelectRoot`.
- **Component:** `TypeScaleSelector`
  - *Change:* Replace `<select>` with `SelectRoot`.
- **Component:** `StudioColorPicker`
  - *Change:* Replace `<input>` with `Input`.

## 4. Business Logic & Workflows 🧠

1.  **Fixed Positioning Strategy:**
    - Apply `positioning={{ strategy: "fixed" }}` to all `MenuRoot` and `SelectRoot` instances where they appear inside scrolled or restricted-height containers (like Accordions).

2.  **Select Value Normalization:**
    - Chakra Select works with `string[]`. Convert numeric values (like ratios) to strings for the collection and parse them back to numbers on change.

3.  **Portal Isolation:**
    - Ensure `MenuContent` and `SelectContent` use the `Portal` component to break out of the local CSS context.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Overlay Separation:** Inspect the DOM when IDE Menu is open; it should be attached to the root portal, not inside the Accordion item.
- **TC-2: Select Sync:** Change Type Scale ratio -> Verify that the underlying token overrides are updated correctly.
- **TC-3: Keyboard Nav:** Ensure Chakra Select components support arrow-key navigation.

### Assertion Strategy
- **Manual Verification:** Open IDE Menu and verify NO scrollbars appear on the Accordion.
- **Visual Audit:** All inputs must have the same primary blue focus ring.

## 5. UI/UX Specifications 🎨

- **Menu Animations:** Add `transition="all 0.2s"` or use Chakra's built-in motion presets for Fade/Scale.
- **Input Styling:** Use `size="sm"` for all inputs inside panels to maximize density.

## 6. Integration Points 🔗

- **select.tsx / menu.tsx:** Core UI primitives.
- **TokenViewer.tsx:** Accordion context.

## 7. Non-Goals & Constraints ⛔

- No new settings fields.
- No changes to color conversion logic.

## 8. Open Questions ❓

- Should we use `Popover` for the Color Picker triggers as well?
    - *Decision:* They already use Popovers; just ensuring they are portalled correctly.
