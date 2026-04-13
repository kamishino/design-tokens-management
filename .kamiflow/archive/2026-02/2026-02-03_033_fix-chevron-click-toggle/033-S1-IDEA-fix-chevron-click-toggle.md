# 💡 IDEA: Fix Chevron Click Toggle

**ID:** 033
**Type:** IDEA
**Slug:** fix-chevron-click-toggle
**Status:** APPROVED
**Chosen Option:** Option A (Wrap Chevron in Trigger)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/CategoryAccordion.tsx` (verified structure)

**Diagnosis:**
The `AccordionItemIndicator` (Chevron) is rendered as a **sibling** to the `Accordion.ItemTrigger`.
- `Accordion.ItemTrigger` handles the click event to toggle the item.
- `AccordionItemIndicator` is just a visual `div` (or span) with no click handler.
- Therefore, clicking the chevron does nothing.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Ensure that clicking the Chevron arrow toggles the Accordion, just like clicking the Title. This matches standard UI expectations where the arrow is an interactive control.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** We separated the Trigger (Title) and Indicator (Chevron) to inject the `IdeMenuButton` in between. This broke the "single trigger" model where the Indicator was inside the Trigger.
- **Why Option A?** We need the Chevron to *act* like a trigger. The cleanest way is to wrap the Chevron in *another* `Accordion.ItemTrigger` or extend the existing one to wrap it (which we can't do because of the IdeMenuButton in the middle).
- **Wait:** We can have **multiple** Triggers for the same Item? YES. Zag.js (underlying Chakra) supports this.

## 3. Core Problem 🚩

1.  **Dead Zone:** The chevron is currently inert.
2.  **Constraint:** Cannot wrap Title + Button + Chevron in one Trigger (nested button error).

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Interactive Chevron** | Must Have | Clicking chevron toggles the item. |
| **Cursor Style** | Must Have | Chevron should show `cursor: pointer`. |

## 5. Technical Approach 🏗️

1.  **Refactor `CategoryAccordion.tsx`:**
    - Wrap the `<AccordionItemIndicator>` in a **second** `<Accordion.ItemTrigger>`.
    - Apply `all: unset` to this second trigger as well to avoid double styling.
    - Ensure it has `display: flex` so the indicator renders correctly inside.

    *Structure:*
    ```jsx
    <HStack>
       <Accordion.ItemTrigger (Title)>...</Accordion.ItemTrigger>
       <Box><IdeMenuButton /></Box>
       <Accordion.ItemTrigger (ChevronWrapper)>
          <AccordionItemIndicator>...</AccordionItemIndicator>
       </Accordion.ItemTrigger>
    </HStack>
    ```

## 6. Success Criteria ✅

- [ ] Clicking Chevron toggles accordion.
- [ ] Clicking Title toggles accordion.
- [ ] No layout regression.

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/033-S1-IDEA-fix-chevron-click-toggle.md`
