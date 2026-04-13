# 🏭 SPECIFICATION: UI Refinement - Floating Overlays & Component Standardization

**ID:** 027
**Type:** SPEC
**Slug:** ui-refinement-floating-overlays
**Parent:** 027-S1-IDEA-ui-refinement-floating-overlays.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with polished UX.
- **Core Painkiller:** Eliminating layout shifts from overlays and standardizing interactive components.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **IDE menu to stay in place when opened** so that the interface feels stable and predictable.
  - _Acceptance:_ Opening the IDE menu does not move the trigger button.
- **Story:** As a **UI Designer**, I want **all dropdowns to float above the content** so that they don't affect the scroll height of their containers.
  - _Acceptance:_ Every `Select` component uses a fixed positioning strategy and is portalled.
- **Story:** As a **Frontend Engineer**, I want **no native browser controls** in the UI so that the app feels like a high-quality "Studio" tool.
  - _Acceptance:_ Every native `<select>` or `<input>` is replaced with its Chakra equivalent.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// No new data models required.
// Using existing createListCollection logic.
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `IdeMenuButton`
  - *Change:* Stabilize the trigger container.
- **Component:** `SelectRoot` (everywhere)
  - *Change:* Set `positioning={{ strategy: "fixed" }}`.

## 4. Business Logic & Workflows 🧠

1.  **Overlay Global Fix:**
    - Standardize all `SelectRoot` and `MenuRoot` instances to use `strategy: "fixed"` to ensure they float above any relative/overflow parents.
    - Ensure `SelectContent` and `MenuContent` are correctly portalled (default in snippets).

2.  **IdeMenuButton Stabilization:**
    - Wrap the two `IconButton` components in a stable `HStack` with a fixed width or specific flex alignment that doesn't change when the "active" state is applied to the menu trigger.
    - Remove the `-1px` negative margin which might be contributing to the shift.

3.  **Standardization Audit:**
    - Replace any remaining `<select>` in `TypeScaleSelector.tsx` or other panels. (Done in previous steps, but will double-check).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Trigger Stability:** Open IDE menu; verify trigger X/Y coordinates remain constant.
- **TC-2: Layout Shift:** Open a Select dropdown inside an accordion; verify the accordion's height remains unchanged.
- **TC-3: Portal Check:** Verify that dropdown content is rendered in the root portal, not inside the accordion DOM node.

### Assertion Strategy
- **Manual Visual Audit:** Required for stability check.
- **Computed Styles Check:** Verify CSS `position: fixed` on overlays.

## 5. UI/UX Specifications 🎨

- **Aesthetic:** Clean, glassmorphic wherever possible.
- **Motion:** Standard Chakra v3 transitions for popovers.

## 6. Integration Points 🔗

- **select.tsx / menu.tsx:** Core UI primitives.
- **TokenViewer.tsx / CategoryAccordion.tsx:** Main consumers.

## 7. Non-Goals & Constraints ⛔

- No new business logic or token processing.
- No changes to the Documentation site layout.

## 8. Open Questions ❓

- None.
