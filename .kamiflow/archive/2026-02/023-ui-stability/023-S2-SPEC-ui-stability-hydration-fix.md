# 🏭 SPECIFICATION: UI Stability & Hydration Fix

**ID:** 023
**Type:** SPEC
**Slug:** ui-stability-hydration-fix
**Parent:** 023-S1-IDEA-ui-stability-hydration-fix.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with a professional, error-free UI.
- **Core Painkiller:** Fixing React hydration errors caused by nested buttons and unstable rendering caused by duplicate keys.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **browser console to be clean of warnings** so that I can focus on real application errors.
  - _Acceptance:_ No "nested button" or "duplicate key" warnings in the console during navigation.
- **Story:** As a **Technical User**, I want to **click anywhere on the category header to open it** even though there's a menu button there.
  - _Acceptance:_ Clicks on the whitespace around the IDE menu trigger the accordion expansion.
- **Story:** As a **UI Designer**, I want the **Type Scale dropdown to be stable** even when multiple scales have similar values.
  - _Acceptance:_ Selecting a scale always updates to the correct item without flickering or identity loss.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Unique Scale Item (Fixed)
export interface UniqueScaleItem {
  id: string; // unique slug like "major-third"
  label: string; // display name
  value: string; // numeric value as string
}

// 2. Collection update
// TypeScaleSelector will use item.id as the key
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `TypeScaleSelector`
  - *Internal Logic:* Map `scale.json` to include an ID field.
- **Component:** `CategoryAccordion`
  - *Markup Refactor:* Remove `IdeMenuButton` from inside `AccordionItemTrigger`.
- **Component:** `IdeMenuButton`
  - *Internal:* Stays the same, but its wrapper in the parent will manage events.

## 4. Business Logic & Workflows 🧠

1.  **Unique Key Generation:**
    - In `TypeScaleSelector.tsx`, change `key={item.value}` to `key={item.id}` or `key={item.label}`.
    - Ensure the `SelectRoot` value binding uses this unique ID.

2.  **DOM De-nesting (The Core Fix):**
    - Current: `AccordionItemTrigger > (Title + IdeMenuButton)`.
    - New: `HStack > (AccordionItemTrigger[flex=1] + IdeMenuButton)`.
    - To maintain the "Full Row Click" feel:
        - The `AccordionItemTrigger` will contain the **Title** and expand to fill the space.
        - The `IdeMenuButton` will be a sibling.
        - Wrap both in a container that has `cursor: pointer`.

3.  **Event Handling:**
    - `IdeMenuButton` container: `onClick={(e) => e.stopPropagation()}` (Already present, but verified).
    - `HStack` wrapper: Add `_hover={{ bg: "gray.50" }}` to simulate the trigger's hover effect across the whole row.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Key Uniqueness:** Mock two scales with value `1.618`. Verify React doesn't warn when rendering them.
- **TC-2: Button Nesting:** Use a DOM inspector to verify that the `button` rendered by `IdeMenuButton` is NOT a descendant of the `button` rendered by `AccordionItemTrigger`.
- **TC-3: Propagation Check:** Click the IDE menu -> Accordion state remains unchanged. Click the title -> Accordion state toggles.

### Assertion Strategy
- **Manual Visual Audit:** 100% required for hover/cursor states.
- **Console Audit:** Zero red/yellow text during boot and interaction.

## 5. UI/UX Specifications 🎨

- **Cursor:** `cursor: pointer` applied to the entire `HStack` cluster in the accordion header.
- **Spacing:** Maintain existing `px={6}` and `py={4}` for visual consistency.

## 6. Integration Points 🔗

- **TypeScaleSelector.tsx:** Fixing the key loop.
- **CategoryAccordion.tsx:** Fixing the DOM nesting.

## 7. Non-Goals & Constraints ⛔

- No functional changes to how tokens are grouped.
- No changes to the IDE protocols.

## 8. Open Questions ❓

- Does Windsurf register a custom protocol?
    - *Decision:* Confirmed as `windsurf://` by user previously.
