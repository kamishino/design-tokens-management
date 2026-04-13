# 🏭 SPECIFICATION: Detached Floating IDE Controller

**ID:** 024
**Type:** SPEC
**Slug:** detached-floating-ide-controller
**Parent:** 024-S1-IDEA-detached-floating-ide-controller.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Manager with high visual fidelity.
- **Core Painkiller:** Visual clutter and layout interference caused by inline action buttons in the accordion header.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want **IDE shortcuts to be hidden by default** so that I can focus on the token data without visual noise.
  - _Acceptance:_ The "Open in IDE" button is invisible until the row is hovered.
- **Story:** As a **Power User**, I want to **access IDE links instantly upon hover** so that I can keep my workflow fast.
  - _Acceptance:_ Hovering over any part of the accordion header reveals the IDE menu button with a smooth fade.
- **Story:** As a **Designer**, I want the **category title to occupy the full width** so that the alignment remains stable regardless of button visibility.
  - _Acceptance:_ The IDE button is positioned using `absolute` so it doesn't affect the flexbox calculation of the title.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// No new data models required.
// This is a UI structure and CSS positioning refactor.
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `CategoryAccordion`
  - *Internal Change:* Refactor the rendering loop of `categories.map`.
  - *DOM Structure:*
    ```html
    <AccordionItem (relative, group)>
      <HStack (Full Width)>
        <AccordionItemTrigger (flex: 1)>
          <Heading />
        </AccordionItemTrigger>
        <Box (absolute, right: 6, opacity: 0, groupHover: opacity: 1)>
          <IdeMenuButton />
        </Box>
      </HStack>
    </AccordionItem>
    ```

## 4. Business Logic & Workflows 🧠

1.  **Layout Detachment:**
    - The `IdeMenuButton` is removed from the horizontal flow of the header.
    - By using `position="absolute"`, its width is ignored by the `AccordionItemTrigger`, allowing the title to align naturally to the left edge of the entire container.

2.  **Hover State Management:**
    - The parent `HStack` or `AccordionItem` is assigned `role="group"`.
    - The child `Box` wrapping the menu button uses `_groupHover={{ opacity: 1, visibility: "visible" }}`.
    - Initial state: `opacity: 0` and `transition: "all 0.2s ease-in-out"`.

3.  **Click Interaction Isolation:**
    - The `Box` wrapper for the button must have a higher `zIndex` (e.g., 2) to ensure it receives clicks before the accordion trigger.
    - Clicks on the button must trigger `e.stopPropagation()` to prevent the accordion from toggling (already implemented in `IdeMenuButton`, but worth verifying).

4.  **Alignment Calculation:**
    - `right: "24px"` (Chakra `6`) to match the standard internal padding of the accordion item.
    - `top: "50%"` + `transform: "translateY(-50%)"` for pixel-perfect vertical centering.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Flow Independence:** Verify that adding/removing the `IdeMenuButton` from the code does NOT shift the horizontal position of the Category Title text.
- **TC-2: Transition Timing:** Verify that the button takes approx 200ms to fade in when the row is hovered.
- **TC-3: Mobile Fallback:** Ensure that on touch devices (where hover doesn't exist), the button is still accessible or shown by default (using media queries or keeping it simple for now).

### Assertion Strategy
- **Manual Verification:** Visual check of alignment using browser "Show Paint Rectangles" or Ruler.
- **Event Check:** Clicking the button area reveals the menu; clicking 10px to the left of the button expands/collapses the accordion.

## 5. UI/UX Specifications 🎨

- **Animation:** Linear or Ease-in-out fade.
- **Z-Index:** Button wrapper at `zIndex={2}`, Trigger at default.
- **Padding:** Ensure `AccordionItemTrigger` has enough `pr` (padding-right) so long titles don't get obscured behind the ghost button.

## 6. Integration Points 🔗

- **CategoryAccordion.tsx:** The primary file for structural changes.
- **IdeMenuButton.tsx:** The target component to be wrapped.

## 7. Non-Goals & Constraints ⛔

- No changes to the actual menu content or IDE protocols.
- No changes to the "Global" or "Typography" tab logic.

## 8. Open Questions ❓

- Should we use `visibility: hidden` in addition to `opacity: 0`?
    - *Decision:* Yes, to prevent accidental clicks on invisible buttons when hover is not active.
