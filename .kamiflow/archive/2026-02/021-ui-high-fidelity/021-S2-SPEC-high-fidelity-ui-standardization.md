# 🏭 SPECIFICATION: High-Fidelity UI Standardization

**ID:** 021
**Type:** SPEC
**Slug:** high-fidelity-ui-standardization
**Parent:** 021-S1-IDEA-high-fidelity-ui-standardization.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a high-performance Design Token Management system with professional UI/UX.
- **Core Painkiller:** Visual inconsistency and layout shifts caused by native browser elements and imperfect overlay positioning.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want the **header to stay on top** while I scroll so that I can switch project context easily.
  - _Acceptance:_ `TokenViewer` header has glassmorphism effect and `position: sticky`.
- **Story:** As a **Technical User**, I want **all controls to look the same** so that the tool feels premium and reliable.
  - _Acceptance:_ All `select` and `input` tags are replaced with Chakra components.
- **Story:** As a **Frontend Developer**, I want **dropdowns to not jump the page** when they open.
  - _Acceptance:_ `Menu` and `Select` use `fixed` positioning strategy.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { createListCollection } from "@chakra-ui/react"

// 1. IDE Collection (for SettingsModal)
export const ideCollection = createListCollection({
  items: [
    { label: "Windsurf", value: "windsurf" },
    { label: "VS Code", value: "vscode" },
    { label: "Cursor", value: "cursor" },
  ],
})

// 2. Project Collection (Dynamic)
// Generated in TokenViewer.tsx
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `TokenViewerHeader`
  - Props: `manifest`, `selectedProject`, `onProjectChange`, `onEnterStudio`, etc.
  - Style: Sticky, Glassmorphic.
- **Component:** `SelectRoot` (from Chakra snippet)
  - Change: Ensure `positioning={{ strategy: "fixed" }}` is applied.
- **Component:** `Slider` (from Chakra snippet)
  - Usage: Replace `<input type="range">`.

## 4. Business Logic & Workflows 🧠

1.  **Overlay Optimization:**
    - Any component that opens a Popover, Menu, or Select MUST use `strategy="fixed"` to break out of overflow containers (like Accordion items).
2.  **Select Value Normalization:**
    - Convert all single-value select states to arrays (e.g., `[value]`) to match Chakra's Select API.
3.  **Global Audit:**
    - Perform a regex search for `<input`, `<select`, `<button`, `<a`.
    - Map `<input type="text" />` -> `Input`.
    - Map `<input type="range" />` -> `Slider`.
    - Map `<select` -> `SelectRoot`.
    - Map `<button` -> `Button`.
    - Map `<a` -> `Link`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Sticky Check:** Verify `top: 0` and `zIndex` on the `TokenViewer` header.
- **TC-2: Layout Shift Check:** Open the "Open in IDE" menu inside an accordion; the accordion should NOT change size.
- **TC-3: Select Sync:** Ensure changing the "Project Target" via the new Chakra Select correctly updates the App state.

### Assertion Strategy
- **Manual Verification:** Scroll through 100+ tokens and check header persistence.
- **Visual Audit:** All inputs must have consistent focus rings.

## 5. UI/UX Specifications 🎨

- **Header Glassmorphism:**
    - `bg`: `rgba(255, 255, 255, 0.8)` or `whiteAlpha.800`.
    - `backdropFilter`: `blur(10px)`.
    - `borderBottom`: `1px solid rgba(0,0,0,0.1)`.
- **Select Styling:**
    - Minimalist border, prominent arrow, smooth fade-in.

## 6. Integration Points 🔗

- **TokenViewer.tsx:** Core layout refactor.
- **SettingsModal.tsx:** Component migration.
- **StudioColorPicker.tsx:** Range-to-Slider migration.

## 7. Non-Goals & Constraints ⛔

- No functional changes to token loading logic.
- No changes to the color conversion engine.

## 8. Open Questions ❓

- Should the ToC widget also be sticky?
    - *Decision:* It already has `position: sticky`. Just need to ensure its `top` value accounts for the new Header height.
