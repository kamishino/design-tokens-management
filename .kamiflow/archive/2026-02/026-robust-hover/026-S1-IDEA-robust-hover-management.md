# 💡 IDEA: Robust Hover Management for IDE Controller

**ID:** 026
**Type:** IDEA
**Slug:** robust-hover-management
**Status:** APPROVED
**Chosen Option:** Option A (Local Component State)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/CategoryAccordion.tsx` (Current implementation).
- **✅ Tech Stack Confirmation:**
    - **UI:** React Hooks + Chakra UI v3.
    - **Issue:** CSS `_groupHover` failing in nested Accordion context.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Managing state for 11+ items might slightly increase memory usage, but for a simple boolean toggle, it is negligible.
    - **Mitigation:** Extract the item into a memoized sub-component to prevent parent re-renders when a single item is hovered.

---

## 1. The Vision 👁️

Guarantee 100% reliability for the **IDE Ghost Actions** by moving from CSS-based hover selectors to **React-controlled visibility**. We will refactor the Accordion Items into specialized sub-components that manage their own hover state. This bypasses the limitations of the Chakra v3 group-hover engine in complex nested structures, ensuring the IDE menu button appears exactly when the user expects it, every time.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User verified that the element is correctly positioned and visible if forced via CSS, but the `_groupHover` selector is simply not firing. The accordion trigger is not reacting to hover either, suggesting a deep isolation issue.
- **Why this approach?** React state (`onMouseEnter`/`onMouseLeave`) is the "atomic option". It is immune to CSS selector priority issues and provides a consistent behavior across all browsers and framework versions.

## 3. Core Problem 🚩

- **Brittle Selectors:** `_groupHover` in Chakra v3 depends on specific attribute inheritance which is failing inside the `AccordionItem` DOM tree.
- **Invisible Controls:** Critical developer shortcuts are inaccessible because the visibility toggle is stuck.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Local Hover State** | **Must Have** | `isHovered` state for each accordion row. |
| **State-Driven Visibility** | **Must Have** | Map `isHovered` to `opacity` and `visibility` props. |
| **Item Decomposition** | **Must Have** | Extract `CategoryAccordionItem` to a local sub-component. |
| **Transition Retention** | **Must Have** | Maintain the 0.2s fade-in effect for a premium feel. |

## 5. Technical Approach 🏗️

1.  **Refactor `CategoryAccordion.tsx`:**
    - Define a `CategoryAccordionItem` component.
    - Move the `AccordionItem` markup into this new component.
2.  **Implement Hover Hook:**
    - Add `const [isHovered, setIsHovered] = useState(false)`.
    - Attach `onMouseEnter={() => setIsHovered(true)}` and `onMouseLeave={() => setIsHovered(false)}` to the `HStack` wrapper.
3.  **UI Linkage:**
    - Update the `Box` wrapping `IdeMenuButton`:
        - `opacity={isHovered ? 1 : 0}`
        - `visibility={isHovered ? "visible" : "hidden"}`
4.  **Verification:** Manual check in the browser.

## 6. Success Criteria ✅

- [ ] IDE Button appears reliably on every hover event.
- [ ] Transition remains smooth (no abrupt blinking).
- [ ] No "nested button" warnings (retaining the fix from Task 023).

## 7. Estimated Timeline ⏳

20 Minutes (🟢 FAST TRACK)

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/026-S1-IDEA-robust-hover-management.md` to create detailed specification.
