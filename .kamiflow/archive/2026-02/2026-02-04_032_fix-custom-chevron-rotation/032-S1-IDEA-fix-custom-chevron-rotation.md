# 💡 IDEA: Fix Custom Chevron Rotation

**ID:** 032
**Type:** IDEA
**Slug:** fix-custom-chevron-rotation
**Status:** APPROVED
**Chosen Option:** Option B (Manual Rotation Props)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/CategoryAccordion.tsx` (missing rotation props)
- `src/components/ui/accordion.tsx` (confirms previous rotation logic was -90deg to 0deg)

**Diagnosis:**
Bypassing the custom `AccordionItemTrigger` wrapper caused the loss of default rotation styles for the `AccordionItemIndicator`.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Restore the expected interactive feedback for the Accordion Chevron. It should rotate smoothly to indicate open/closed state, matching the established design system (Right-pointing when closed, Down-pointing when open).

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The raw `AccordionItemIndicator` component from Chakra UI is stateless regarding rotation unless explicitly styled via the `rotate` prop using the `_open` pseudo-prop.
- **Why Option B?** It replicates the exact behavior of the previous custom component, ensuring UI consistency.

## 3. Core Problem 🚩

1.  **Missing Feedback:** Chevron is static, confusing users about the state.
2.  **Regression:** Previous refactor (Task 031) fixed the DOM but broke the style.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Rotation Logic** | Must Have | `rotate={{ base: "-90deg", _open: "0deg" }}` |
| **Visual Consistency** | Must Have | Match exact degrees from `ui/accordion.tsx`. |

## 5. Technical Approach 🏗️

1.  **Refactor `CategoryAccordion.tsx`:**
    - Locate `<AccordionItemIndicator>`.
    - Add `rotate={{ base: "-90deg", _open: "0deg" }}` prop.

## 6. Success Criteria ✅

- [ ] Chevron points RIGHT when closed.
- [ ] Chevron points DOWN when open.
- [ ] Animation is smooth.

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/032-S1-IDEA-fix-custom-chevron-rotation.md`
