# 💡 IDEA: Detached Floating IDE Controller

**ID:** 024
**Type:** IDEA
**Slug:** detached-floating-ide-controller
**Status:** APPROVED
**Chosen Option:** Option A (Absolute Ghost Pinning)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/CategoryAccordion.tsx`: Main structure to be refactored.
    - `src/components/explorer/IdeMenuButton.tsx`: The component to be "detached".

- **✅ Tech Stack Confirmation:**
    - **UI:** Chakra UI v3.
    - **Positioning:** CSS `absolute` (functionally meeting the "flow-independent" requirement).

- **⚠️ Assumptions & Risks:**
    - **Assumption:** The user's request for "fixed" refers to the CSS property `position: fixed`, but they might actually need the layout behavior of `position: absolute` which detaches an element from the document flow without breaking with page scrolling. 
    - **Decision:** I will use `absolute` within a `relative` parent to ensure the button scrolls with the item while having zero impact on the title's layout or the header's height.

---

## 1. The Vision 👁️

Achieve a high-fidelity, distraction-free interface for the **Global Primitives Explorer**. We will "detach" the IDE Menu button from the standard layout flow, allowing the Category Title to occupy the full header width without interference. The IDE controls will become "Ghost Actions"—completely invisible by default and appearing only when the user hovers over an accordion row, pinned precisely to the right edge via non-invasive positioning.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user wants the IDE button to stop acting as a flexbox sibling that squashes or shifts the title. They requested "Hover-to-reveal" to keep the UI clean and "Fixed/Calculated" positioning to ensure zero layout impact.
- **Why Option A (Absolute Pinning)?** While the user mentioned `fixed`, `absolute` positioning relative to the header is the industry-standard way to "detach" an element from flow in a scrolling list. It ensures the button doesn't affect the height of the component (as requested) while maintaining its attachment to the specific category during scroll.

## 3. Core Problem 🚩

- **Flexbox Squashing:** The IDE button currently takes up space in the `HStack`, pushing the title to the left and limiting its growth.
- **Visual Noise:** Having 11+ IDE icons visible at all times is repetitive and adds cognitive load.
- **Layout Jitter:** The previous fix (HStack) still calculates width for the button, preventing a truly "floating" feel.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Flow-Independent Position**| **Must Have** | Use `absolute` positioning to remove button from the `HStack` flow. |
| **Hover-Triggered Visibility**| **Must Have** | `opacity: 0` by default, `opacity: 1` on row hover. |
| **Zero-Impact Layout** | **Must Have** | Ensure the Title can expand 100% without the button shifting it. |
| **Precision Alignment** | **Must Have** | Pin to the far right with consistent padding (`right: 6`). |
| **Calculated Centering** | **Must Have** | Vertical centering via `top: 50%` and `transform`. |

## 5. Technical Approach 🏗️

1.  **Refactor `CategoryAccordion.tsx`:**
    - Change the header container (`HStack`) to `position: "relative"` and `role: "group"`.
    - Apply `flex={1}` and `width: "full"` to the `AccordionItemTrigger`.
2.  **Detach Button:**
    - Wrap `IdeMenuButton` in a `Box` with:
        - `position: "absolute"`
        - `right: 6`
        - `top: "50%"`
        - `transform: "translateY(-50%)"`
        - `zIndex: 2`
        - `opacity: 0` (default)
        - `transition: "opacity 0.2s"`
3.  **Hover Logic:**
    - Use Chakra's group hover: `_groupHover={{ opacity: 1 }}` on the button wrapper.
4.  **Polish:** Ensure the `AccordionItemTrigger` has enough right-padding to prevent the title text from overlapping the floating button if the text is very long.

## 6. Success Criteria ✅

- [ ] The IDE Button does not appear in the DOM inspector's flow calculation for the Title.
- [ ] Moving the mouse over an Accordion row makes the IDE Button fade in.
- [ ] Clicking the far right edge (where the button is) triggers the IDE menu, not the accordion expand.
- [ ] Component height remains identical whether the button is visible or hidden.

## 7. Estimated Timeline ⏳

0.5 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/024-S1-IDEA-detached-floating-ide-controller.md` to create detailed specification.
