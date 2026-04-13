# 💡 IDEA: Portal-Based Floating Lab

**ID:** 089
**Type:** IDEA
**Slug:** portal-floating-lab
**Status:** APPROVED
**Chosen Option:** Option A (The Portal Escape)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/FloatingLab.tsx` (Target for Portal wrapping)
- `src/components/studio/StudioView.tsx` (Current parent)

✅ Functions Verified: 
- `FloatingLab` currently returns a `VStack` with `position="relative"` (wait, checked previous read_file, it uses a `VStack` wrapper now).
- Inner `Box` uses `position="fixed"`.

⚠️ Assumptions Made: 
- Using `<Portal>` from Chakra UI will correctly move the DOM node to `document.body` and preserve event bubbling/Context (Chakra's Portal usually does).

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Restore the "Floating" behavior of the Floating Lab by moving it out of the `StudioView` DOM hierarchy and into a React Portal. This ensures it is always positioned relative to the browser viewport, regardless of CSS transforms or filters applied to the main content area.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The `FloatingLab` stopped working (stuck at bottom) because it was nested inside `StudioView`, which likely has CSS properties (like `backdrop-filter` or `transform` context from animations) that trap `position: fixed` elements.
- **Why this option?** Portals are the architectural solution to this problem. They allow components to logically exist in one place (receiving props/state) but physically render in another (the body), bypassing CSS containment.

## 3. Core Problem 🚩

- `FloatingLab` is trapped in the stacking context of `StudioView`.
- Users cannot see/use the lab when scrolling because it moves with the content instead of staying fixed.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Portal Wrapping** | Must Have | Wrap the entire `FloatingLab` output in `<Portal>`. |
| **Z-Index Elevation** | Must Have | Ensure it sits above all other content (e.g., zIndex 2000+). |
| **Click Propagation** | Should Have | Verify clicks inside the Portal don't trigger "close inspect" logic improperly (handled by event capturing in previous task). |

## 5. Technical Approach 🏗️

- **Modify `FloatingLab.tsx`**:
    - Import `Portal` from `@chakra-ui/react`.
    - Wrap the root `VStack` in `<Portal>`.
    - Ensure `zIndex` is high enough.

## 6. Success Criteria ✅

- [ ] Floating Lab stays fixed at the bottom-center of the *screen* while scrolling.
- [ ] Inspect Mode banner also stays fixed.
- [ ] No layout regression in StudioView.

## 7. Estimated Timeline ⏳

- 15 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/089-S1-IDEA-portal-floating-lab.md` to create detailed specification.
