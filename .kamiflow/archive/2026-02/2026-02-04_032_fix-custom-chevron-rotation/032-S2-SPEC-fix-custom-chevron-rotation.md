# 📋 SPEC: Fix Custom Chevron Rotation & Accordion Toggle

**ID:** 032
**Type:** SPEC
**Slug:** fix-custom-chevron-rotation
**Status:** DRAFT
**Reference:** `032-S1-IDEA-fix-custom-chevron-rotation.md`

---

## 1. Overview 🎯

Fix two regressions caused by the recent layout refactor:
1.  **Static Chevron:** The arrow doesn't rotate because we bypassed the custom wrapper's default props.
2.  **Broken Toggle (New):** The user reports that clicking doesn't expand the content. This suggests that the `HStack` wrapper around the `Accordion.ItemTrigger` might be intercepting events or the Trigger isn't propagating the click correctly to the Item context because of how it's nested or styled.

## 2. User Stories 👤

- **As a User,** when I click the category header, I expect the content to expand/collapse.
- **As a User,** I expect the arrow to point right when closed and down when open.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**CategoryAccordionItem Structure:**
Current (Broken):
```jsx
<AccordionItem>
  <HStack> (Click listener might be missing here if Trigger doesn't fill space)
    <Accordion.ItemTrigger> (Might be 0-width or blocked)
    <IdeMenuButton>
    <AccordionItemIndicator>
  </HStack>
</AccordionItem>
```

Target (Fixed):
- We need to ensure the **Click** event on the `HStack` (or the Trigger) actually toggles the Accordion Item.
- `Accordion.ItemTrigger` is the element that carries the `data-part="trigger"` and click handlers for Zag.js (Chakra's engine).
- If we put `Accordion.ItemTrigger` *inside* an `HStack`, only clicking the text (inside the Trigger) will toggle it. Clicking the empty space in `HStack` won't work unless the Trigger expands to fill it.

**Refined Structure:**
```jsx
<AccordionItem>
  <Accordion.ItemTrigger style={{ all: 'unset', width: '100%', display: 'block' }}>
      <HStack>
          <Heading>Title</Heading>
          <Box onClick={e => e.stopPropagation()}>
             <IdeMenuButton />
          </Box>
          <AccordionItemIndicator rotate={{ base: "-90deg", _open: "0deg" }}>
             <LuChevronDown />
          </AccordionItemIndicator>
      </HStack>
  </Accordion.ItemTrigger>
</AccordionItem>
```
*Wait!* This re-introduces the nesting issue if `IdeMenuButton` is a button inside `Accordion.ItemTrigger` (which renders a button). **We cannot do this.**

**Alternative Solution (The Real Fix):**
We must keep them as siblings (to avoid button-in-button), BUT we must use the `Accordion.ItemTrigger` as the *wrapping container* for the Title, and accept that the `IdeMenuButton` area is NOT part of the trigger.
OR, we rely on the `HStack` having `position: relative` and overlaying the trigger? No.

**The Hybrid Approach (Valid DOM + Functional Toggle):**
Chakra's `Accordion.ItemTrigger` renders a `button`.
We need a `div` that acts as the row container.
Inside:
1. `Accordion.ItemTrigger` (Title) -> Flex 1 (Fills space).
2. `IdeMenuButton` -> Sibling.
3. `AccordionItemIndicator` -> Sibling.

If clicking "doesn't work", it's likely because `Accordion.ItemTrigger` isn't capturing the click, or z-index issues.
If the User clicked the "empty space" in the row, and that space was padding of `HStack` (div) and not the `Trigger` (button), nothing happens.

**Fix:** Move padding from `HStack` into `Accordion.ItemTrigger`.

## 4. Technical Logic ⚙️

### 4.1 Fix Rotation
- Add `rotate={{ base: "-90deg", _open: "0deg" }}` to `AccordionItemIndicator`.

### 4.2 Fix Toggle (Click Area)
- **Current:** `HStack` has padding. `Trigger` is inside.
- **Problem:** Clicking padding = clicking `div` (HStack) = No Toggle.
- **Solution:**
  - Remove padding from `HStack`.
  - Add padding to `Accordion.ItemTrigger`.
  - Make `Accordion.ItemTrigger` `width="100%"` and `flex={1}`.
  - *Constraint:* `IdeMenuButton` and `Indicator` need to be vertically aligned.
  - If we put padding on Trigger, the Button/Indicator (siblings) will be pushed out or misaligned if they don't share the padding context.

**Revised Layout Strategy:**
```jsx
<AccordionItem>
  <HStack px={6} py={4}>  <-- Keep padding on container for alignment
     <Accordion.ItemTrigger style={{ all: 'unset', flex: 1, cursor: 'pointer', height: '100%', display: 'flex', alignItems: 'center' }}>
        {/* We need a transparent overlay or full fill */}
        <Heading>Title</Heading>
        {/* Pseudo-element to fill space? */}
     </Accordion.ItemTrigger>
     
     <IdeMenuButton />
     <AccordionItemIndicator rotate={{...}} />
  </HStack>
</AccordionItem>
```
If `Accordion.ItemTrigger` is `flex: 1`, it consumes available space. Clicking it works.
The issue is likely that `all: unset` removed `display: block/flex` or `height` so it collapsed to 0 height or text-only width.

**Action:** Ensure `Accordion.ItemTrigger` has `display: flex`, `alignItems: center`, `flex: 1`, `height: 100%`.

## 5. Acceptance Criteria ✅

- [ ] Chevron rotates correctly (-90 -> 0).
- [ ] Clicking the Category Title toggles the accordion.
- [ ] Clicking the empty space between Title and Button toggles the accordion.
- [ ] Clicking the IdeMenuButton does NOT toggle.

## 6. Implementation Plan 🚀

1.  **Modify `CategoryAccordion.tsx`:**
    - Update `AccordionItemIndicator` props for rotation.
    - Update `Accordion.ItemTrigger` styling:
      - Ensure `display: flex`, `width: 100%`, `height: 100%`.
      - Check if `pointer-events` are blocked.
