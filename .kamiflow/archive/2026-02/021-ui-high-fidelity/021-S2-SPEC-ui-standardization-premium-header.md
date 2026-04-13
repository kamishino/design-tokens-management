# 🏭 SPECIFICATION: UI Standardization & Premium Header

**ID:** 021
**Type:** SPEC
**Slug:** ui-standardization-premium-header
**Parent:** 021-S1-IDEA-ui-standardization-premium-header.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with polished UI/UX.
- **Core Painkiller:** Eliminating the visual friction of native browser elements and ensuring stable overlay interactions.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want the **header to stay pinned** while I audit long token lists so that I can switch projects instantly.
  - _Acceptance:_ Header uses `position: sticky`, `top: 0`, and glassmorphism styling.
- **Story:** As a **Technical Lead**, I want **all controls to use Chakra components** so that the application feels like a unified desktop tool.
  - _Acceptance:_ All sliders, switches, and selects are Chakra-fied.
- **Story:** As a **UI Engineer**, I want the **IDE menu to float correctly** so that it doesn't break accordion item layouts.
  - _Acceptance:_ `Menu` and `Select` overlays use `fixed` positioning strategy.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { createListCollection } from "@chakra-ui/react"

// 1. Template Collection (for Studio)
export const templateCollection = createListCollection({
  items: [
    { label: "Landing Page", value: "landing" },
    { label: "Dashboard", value: "dashboard" },
  ],
})

// 2. Project Collection (for Explorer)
// Calculated dynamically in TokenViewer
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `SelectRoot` (Chakra Snippet)
  - Change: Set `positioning={{ strategy: "fixed" }}`.
- **Component:** `MenuRoot` (Chakra Snippet)
  - Change: Set `positioning={{ strategy: "fixed" }}`.
- **Component:** `Slider` (Chakra Snippet)
  - Usage: Replace `<input type="range" />`.

## 4. Business Logic & Workflows 🧠

1.  **Header Glassmorphism Logic:**
    - Apply `rgba(255, 255, 255, 0.8)` background with `backdropFilter: blur(10px)`.
    - Set `zIndex` to at least `1000` to stay above accordion items.
2.  **Visualizer Standardization:**
    - Replace the `<table>` in `TypographyVisualizer` with Chakra's `Table` component.
    - Replace raw range inputs with the `Slider` snippet.
    - Replace the checkbox in `GridLayoutVisualizer` with the `Switch` snippet.
3.  **Overlay Global Fix:**
    - Standardize all `SelectRoot` and `MenuRoot` instances to use `strategy: "fixed"` to ensure they float above any relative/overflow parents.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Sticky Persistence:** Check if header stays fixed during scroll.
- **TC-2: Layout Shift:** Open an IDE menu inside a deeply nested accordion; verify the accordion's height remains unchanged.
- **TC-3: Interaction Sync:** Changing a Slider correctly triggers the `onUpdate` callback in visualizers.

### Assertion Strategy
- **Unit Tests:** For any logic updates in grouping or parsing.
- **Manual Check:** Visual audit of all input states (hover, focus, disabled).

## 5. UI/UX Specifications 🎨

- **Premium Header:** Elegant, minimalist, using `gray.200` for the bottom border.
- **High Density:** Use `size="sm"` for most interactive components to maintain a professional "Studio" density.

## 6. Integration Points 🔗

- **TokenViewer.tsx:** The main shell for the Sticky Header.
- **Visualizer Components:** Target for input standardization.

## 7. Non-Goals & Constraints ⛔

- No new business logic or token processing.
- No changes to the Documentation site layout.

## 8. Open Questions ❓

- Should we use `Portal` for the `Select` component?
    - *Decision:* Yes, it is required for `fixed` strategy to work properly in Chakra v3.
