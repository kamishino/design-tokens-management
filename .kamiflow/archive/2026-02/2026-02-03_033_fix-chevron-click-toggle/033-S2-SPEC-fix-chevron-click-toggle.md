# 📋 SPEC: Fix Chevron Click Toggle

**ID:** 033
**Type:** SPEC
**Slug:** fix-chevron-click-toggle
**Status:** DRAFT
**Reference:** `033-S1-IDEA-fix-chevron-click-toggle.md`

---

## 1. Overview 🎯

Restore click-to-toggle functionality for the Accordion Chevron by wrapping it in a secondary `Accordion.ItemTrigger`. This enables the expected interaction where clicking the arrow expands/collapses the content, even though it is physically separated from the main title trigger.

## 2. User Stories 👤

- **As a User,** when I click the chevron arrow, I expect the category to expand or collapse.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**Trigger Style Props:**
We will use the same "unstyled" approach for the chevron trigger as we did for the title trigger to avoid default button styles interfering with the indicator's rotation or layout.

```typescript
// Style for the Chevron Wrapper
const chevronTriggerStyle = {
  all: 'unset',
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer',
  height: '100%',
  // Ensure it doesn't stretch weirdly
};
```

## 4. Technical Logic ⚙️

### 4.1 Multiple Triggers
Chakra UI / Zag.js allows multiple elements to act as triggers for the same Accordion Item. We just need to render another `Accordion.ItemTrigger`.

### 4.2 DOM Structure
```jsx
<HStack>
  {/* Trigger 1: Title Area */}
  <Accordion.ItemTrigger flex={1}>
     <Heading>Title</Heading>
  </Accordion.ItemTrigger>

  {/* Spacer/Action */}
  <Box> <IdeMenuButton /> </Box>

  {/* Trigger 2: Chevron Area */}
  <Accordion.ItemTrigger>
     <AccordionItemIndicator>
        <LuChevronDown />
     </AccordionItemIndicator>
  </Accordion.ItemTrigger>
</HStack>
```

## 5. Acceptance Criteria ✅

- [ ] Clicking `AccordionItemIndicator` (Chevron) toggles the accordion.
- [ ] Hover cursor on Chevron is `pointer`.
- [ ] No double-click or bubbling issues.

## 6. Implementation Plan 🚀

1.  **Refactor `CategoryAccordion.tsx`:**
    - Wrap the existing `<AccordionItemIndicator>` block in a new `<Accordion.ItemTrigger>`.
    - Apply `style={{ all: 'unset', display: 'flex', cursor: 'pointer' }}` to this new trigger.
