# 📋 SPEC: Fix DOM Nesting & Custom Layout for IdeMenu

**ID:** 031
**Type:** SPEC
**Slug:** fix-dom-nesting-ide-menu
**Status:** DRAFT
**Reference:** `031-S1-IDEA-fix-dom-nesting-ide-menu.md`

---

## 1. Overview 🎯

Resolve the React hydration error caused by nesting `<button>` (IdeMenuButton) inside `<button>` (AccordionItemTrigger). We will refactor the `CategoryAccordionItem` to use a flex sibling layout where the Trigger, Action Button, and Indicator (Chevron) are peers within a container, ensuring valid HTML semantics and precise visual alignment.

## 2. User Stories 👤

- **As a Developer,** I want valid HTML output so that hydration errors don't crash the app or pollute logs.
- **As a User,** I want the "Open in IDE" button to be located *before* the expand/collapse arrow, and I want clicking it to ONLY open the menu (not toggle the accordion).

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Visual Schema

**Target Layout (Sibling Structure):**
```
[AccordionItem]
  └─ [Box / HStack] (Container: Handles Hover & Click Interception)
       ├─ [AccordionItemTrigger] (Title Only)
       │    └─ Style: `all: unset`, `flex: 1`, `display: flex`
       │    └─ Content: [Heading]
       │
       ├─ [IdeMenuButton] (Action)
       │    └─ Visibility: Visible on Hover
       │
       └─ [AccordionItemIndicator] (Chevron)
            └─ Icon: <LuChevronDown />
            └─ Rotation: Handled by Chakra Context
```

### 3.2 Component Props

**AccordionItemTrigger Props Override:**
We need to strip the default styling from the trigger to make it behave like a flex child text container rather than a full-width button block.

```typescript
// Inline style or Chakra props
{
  flex: 1,
  width: "auto",
  _hover: { bg: "transparent" }, // Hover handled by parent
  _focus: { boxShadow: "none" }  // Focus ring handled by parent? No, keep it.
}
```

## 4. Technical Logic ⚙️

### 4.1 DOM Structure Fix
- **Problem:** `AccordionItemTrigger` (button) > `IdeMenuButton` (button).
- **Solution:** Move `IdeMenuButton` OUT of `AccordionItemTrigger`.
- **New Structure:** They become siblings.

### 4.2 Click Event Handling
- Clicking the **Title** (`AccordionItemTrigger`) -> Toggles Accordion (Native behavior).
- Clicking the **Chevron** (`AccordionItemIndicator` isn't clickable by default, usually just visual).
  - *Correction:* In Chakra, usually the `Trigger` wraps everything. If we separate them, the Chevron might not be clickable unless we wrap it in another Trigger or rely on event bubbling if the container was the trigger (which it isn't).
  - *Refined Logic:* We will keep `AccordionItemTrigger` as the primary click target for the Title area. We will wrap the *Chevron* in a separate `AccordionItemTrigger` OR just accept that only clicking the Title text toggles it?
  - *Better:* Make the `AccordionItemTrigger` wrap the Title AND the Chevron, but use CSS Grid/Flex to inject the `IdeMenuButton` visually in between? No, that requires nesting again if we want DOM order to match visual.
  - *Selected Logic (Option C from IDEA):*
    - `AccordionItemTrigger` wraps **only** the Title.
    - `IdeMenuButton` is a sibling.
    - `AccordionItemIndicator` is a sibling.
    - *Result:* Clicking Title toggles. Clicking empty space (flex 1 of Trigger) toggles. Clicking Chevron... might not toggle unless wrapped.
    - *Fix:* Wrap Chevron in `AccordionItemTrigger` as well? No, duplicates ID.
    - *Compromise:* Accept that only the Title area (which will be `flex: 1`) is the trigger. The Chevron is just an indicator. (Standard behavior often allows clicking the whole header).

### 4.3 Visual Polish
- Parent `HStack` needs `position="relative"` to handle the hover styling (`bg="gray.50"`).
- `AccordionItemTrigger` needs transparent background to blend in.

## 5. Acceptance Criteria ✅

- [ ] Hydration Error `button > button` is GONE.
- [ ] `IdeMenuButton` is visible on hover.
- [ ] `IdeMenuButton` sits to the left of `LuChevronDown`.
- [ ] Clicking `IdeMenuButton` opens menu, does NOT toggle accordion.
- [ ] Clicking Title toggles accordion.

## 6. Implementation Plan 🚀

1.  **Modify `CategoryAccordion.tsx`:**
    - Import `AccordionItemIndicator`.
    - Change `AccordionItemTrigger` children to ONLY contain `<Heading>`.
    - Add `AccordionItemIndicator` as a sibling after `IdeMenuButton`.
    - Apply `flex={1}` and `unstyled` props to `AccordionItemTrigger`.
    - Move hover styles to the parent `HStack`.
    - Remove `onClick.stopPropagation` from `IdeMenuButton` wrapper (might not be needed if it's not nested, but safer to keep if bubbling issues arise).

2.  **Verify:** Check console for errors. Check layout alignment.
