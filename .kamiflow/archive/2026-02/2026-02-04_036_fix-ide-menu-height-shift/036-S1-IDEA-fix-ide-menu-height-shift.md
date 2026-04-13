# 💡 IDEA: Fix IdeMenu Layout Shift (Height Increase)

**ID:** 036
**Type:** IDEA
**Slug:** fix-ide-menu-height-shift
**Status:** APPROVED
**Chosen Option:** Option A (Ghost Trigger)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/IdeMenuButton.tsx` (Current: `AppMenuRoot` -> `MenuTrigger` -> `IconButton`).
- `src/components/explorer/CategoryAccordion.tsx` (Parent container: `HStack`).

**Diagnosis:**
The user reports that when the menu opens, the `CategoryAccordionItem`'s height increases.
This usually happens if:
1. The `MenuTrigger` or `AppMenuRoot` changes its display/dimensions when active.
2. OR the `MenuContent` (even with `portalled={true}`) is somehow affecting the parent flow (unlikely if portalled correctly, but maybe the *placeholder* or Popper anchor creates space).
3. OR `AppMenuRoot` wraps the trigger in a `div` (default behavior) that changes layout.

**Investigation:**
`AppMenuRoot` is a wrapper around `ChakraMenuRoot`.
If `IdeMenuButton` component returns `AppMenuRoot`, and `AppMenuRoot` renders a `div` (or Fragment?), does it affect the flex child?
The `IdeMenuButton` is inside a `Box` inside an `HStack`.
If `IconButton` changes size/border on focus/active state? No, ghost variant usually doesn't.

**Wait:** If the height increases *when it displays*, maybe the `MenuContent` is NOT portalled correctly despite the prop, or the `Popper` anchor logic inserts a spacer?
OR, simply the `IconButton` has different dimensions when `aria-expanded="true"`.

**Constraint:** User wants **zero layout shift**.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Eliminate the layout shift (height increase) triggered by opening the IDE menu. The menu trigger should be absolutely stable and have zero impact on the surrounding accordion row dimensions.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The `IdeMenuButton` is a child of a Flex container. If its height changes even by 1px (e.g. border, padding, line-height change on active), the parent Flex container might expand.
- **Why Option A?** By ensuring the Trigger is strictly sized and using `asChild` correctly, we prevent wrapper `divs` from introducing rogue line-heights or block formatting contexts that expand the row.

## 3. Core Problem 🚩

1.  **Layout Shift:** Row expands when menu opens.
2.  **Possible Wrapper:** `MenuRoot` might be rendering a block-level wrapper.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Zero Shift** | Must Have | Opening menu must not change row height. |
| **Strict Sizing** | Must Have | Force `IdeMenuButton` container to match `IconButton` height. |

## 5. Technical Approach 🏗️

1.  **Inspect `IdeMenuButton`:**
    - It returns `AppMenuRoot`.
    - Check if `AppMenuRoot` renders a wrapper. If `MenuRoot` renders a fragment, we are good. If it renders a div, we need to style it.
    - *Correction:* Chakra `Menu` logic. The Trigger is the reference.
2.  **Fix:**
    - Ensure `IdeMenuButton` (the component) returns a fixed-height container OR `MenuTrigger` is strictly styled.
    - Add `height="24px"` (or whatever the icon button size is) to the wrapper `Box` in `CategoryAccordion.tsx`.
    - OR use `lineHeight="0"` on the wrapper to prevent text-node expansion.

    *Refined Plan:* In `CategoryAccordion.tsx`, the `IdeMenuButton` is wrapped in a `Box`.
    ```jsx
    <Box ...> <IdeMenuButton /> </Box>
    ```
    If `IdeMenuButton` returns a fragment (MenuRoot), and Trigger is an IconButton...
    The `IconButton` `size="xs"` has a height.
    If the active state adds a border or changes padding?
    
    *Alternative:* The `MenuContent` might be injecting a `div` for positioning?
    
    **Strategy:** Force strict dimensions on the container `Box` in `CategoryAccordion.tsx` to "cage" the button.

## 6. Success Criteria ✅

- [ ] Opening menu -> No pixel shift in Accordion Row.

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/036-S1-IDEA-fix-ide-menu-height-shift.md`
