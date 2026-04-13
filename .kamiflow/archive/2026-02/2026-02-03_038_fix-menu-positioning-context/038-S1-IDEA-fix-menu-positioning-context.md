# 💡 IDEA: Fix Menu Positioning Context

**ID:** 038
**Type:** IDEA
**Slug:** fix-menu-positioning-context
**Status:** APPROVED
**Chosen Option:** Option A (Relative Wrapper)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

✅ **Files Verified:**
- `src/components/explorer/IdeMenuButton.tsx` (Currently returns `MenuRoot` -> `MenuTrigger`).

**Diagnosis:**
The user points out that for `absolute` positioning to work reliably (anchoring the menu to the button), the container (`MenuRoot` scope) needs `position: relative`. Since `MenuRoot` is a logical component (Fragment-like), we need a physical `Box` wrapper with `position: relative` to act as the offset parent for the `absolute` `MenuContent`.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Ensure the `IdeMenuButton` creates a local positioning context (`position: relative`) so that the absolute menu content anchors strictly to it, ignoring external stacking contexts or Popper miscalculations.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** `position: absolute` elements position themselves relative to the nearest ancestor with `position: relative/absolute/fixed`. If `IdeMenuButton` doesn't provide this, the menu might anchor to a parent container or body.
- **Why Option A?** Wrapping the Trigger and Content in a `relative` Box is the standard CSS solution for dropdown anchors.

## 3. Core Problem 🚩

1.  **Missing Context:** `MenuRoot` doesn't render a DOM node, so no `relative` context exists.
2.  **Drifting Menu:** Without a local anchor, the menu might drift or misalign.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Relative Anchor** | Must Have | Wrap internals in `Box position="relative"`. |
| **Absolute Content** | Must Have | `MenuContent position="absolute"`. |
| **Zero Height** | Must Have | `MenuContent` removed from flow. |

## 5. Technical Approach 🏗️

1.  **Refactor `IdeMenuButton.tsx`:**
    - Inside `MenuRoot`, add `<Box position="relative">`.
    - Place `MenuTrigger` and `MenuContent` inside this Box.
    - Add explicit `position="absolute"`, `top="100%"`, `right="0"` (or let placement handle it) to `MenuContent`.
    - *Correction:* If we rely on Popper (`positioning` prop), we don't need manual `top/right`. But if we want *pure* CSS stability (User requested "absolute"), manual might be better. Let's stick to Popper first but with the correct anchor. If Popper fights, we disable it.
    - User said: "MenuContent should be absolute and MenuRoot should be relative".
    - `MenuRoot` prop `positioning={{ strategy: 'absolute' }}` is correct for Popper.
    - Adding `Box position="relative"` provides the boundary.

## 6. Success Criteria ✅

- [ ] Menu renders anchored to the button.
- [ ] No layout shift.

## 7. Estimated Timeline ⏳

0.1 Days

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/038-S1-IDEA-fix-menu-positioning-context.md`
