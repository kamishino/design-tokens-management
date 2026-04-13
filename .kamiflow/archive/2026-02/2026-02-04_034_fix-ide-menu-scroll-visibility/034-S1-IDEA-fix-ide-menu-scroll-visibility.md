# 💡 IDEA: Fix IdeMenu Visibility on Scroll

**ID:** 034
**Type:** IDEA
**Slug:** fix-ide-menu-scroll-visibility
**Status:** APPROVED
**Chosen Option:** Option B (Explicit Portal)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/IdeMenuButton.tsx` (Current implementation uses `css={{ position: "fixed !important" }}` but no `<Portal>`).

**Diagnosis:**
The `MenuContent` is rendering inside the `CategoryAccordion` DOM tree. Since the Accordion likely has layout constraints (and potentially `overflow`), dragging/scrolling can clip the menu or misposition it because the `fixed` forcing conflicts with the container's context. Moving it to a `Portal` ensures it renders at the document root, free from parent clipping and z-index wars.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Ensure the `IdeMenuButton` dropdown is always visible and correctly positioned, even when the user has scrolled down the page. By portaling the menu content to the document body, we eliminate clipping issues and positioning conflicts caused by the complex Accordion layout.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current hack `position: fixed !important` tries to force stability but fails when the reference point (trigger) moves during scroll, or when stacking contexts fight.
- **Why Option B?** Portals are the standard solution for overlays (Menus, Tooltips) that need to float above all other UI elements regardless of scroll position or parent `overflow: hidden`.

## 3. Core Problem 🚩

1.  **Disappearing Menu:** Menu is likely clipped or mispositioned when scrolled.
2.  **CSS Conflict:** Hardcoded `fixed` CSS might be fighting with Popper.js calculations.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Portal Integration** | Must Have | Wrap `MenuContent` in `<Portal>`. |
| **Clean CSS** | Must Have | Remove the `css={{ position: "fixed !important" }}` hack. |
| **Z-Index** | Should Have | Ensure it's high enough (standard Chakra Portal handles this). |

## 5. Technical Approach 🏗️

1.  **Refactor `IdeMenuButton.tsx`:**
    - Import `Portal` from `@chakra-ui/react`.
    - Wrap `<MenuContent>` inside `<Portal>`.
    - Remove the `css` prop from `MenuContent` (let `AppMenuRoot`'s `strategy="fixed"` handle the positioning logic naturally).

## 6. Success Criteria ✅

- [ ] Menu opens correctly at the top of the page.
- [ ] Menu opens correctly when scrolled down.
- [ ] Menu is not clipped by Accordion boundaries.

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/034-S1-IDEA-fix-ide-menu-scroll-visibility.md`
