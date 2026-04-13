# 💡 IDEA: Precision Token Inspector

**ID:** 054
**Type:** IDEA
**Slug:** precision-token-inspector
**Status:** APPROVED
**Chosen Option:** Option B (The Precision Inspector)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/hooks/useGlobalTokens.ts`: Currently only loads `base` and `alias` folders. Missing `generated`.
- `src/components/TokenViewer.tsx`: `InspectorOverlay` uses static `rect` positioning.
- `tokens/global/generated/typography-scale.json`: Exists and contains the missing `{font.size.scale.x}` definitions.

✅ **Functions Verified:**
- `resolveTerminalValue`: Logic is sound but relies on the global token pool being complete.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Ensure 100% reference resolution accuracy by incorporating generated tokens into the global dependency graph. We will upgrade the hover experience to a "Mouse-Relative Inspector" that follows the cursor for a more responsive feel, and add a one-click "Copy Root Value" utility to streamline the design-to-code workflow.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The inability to resolve `{font.size.scale.x}` is due to the missing data from the `generated/` directory in the global token pool. Without these files, the reference engine hits a "dead end".
- **Why this option?** Option B provides the most practical and professional solution. Mouse-relative positioning feels more modern and intuitive than row-level tooltips. Including a copy button directly in the inspector provides immediate utility for developers.

## 3. Core Problem 🚩

- **Incomplete Graph:** References to generated tokens (like scales) are broken because the files aren't loaded.
- **Static Positioning:** Current tooltips are anchored to the row, which can feel "disconnected" on high-density screens.
- **Action Gap:** Users can see the root value but have to manually type or find it to copy it.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Generated Data Sync** | Must Have | Load all JSON files from `tokens/global/generated/` |
| **Mouse-Follow Overlay** | Must Have | Update `InspectorOverlay` to track `clientX/clientY` |
| **Copy Root Value** | Must Have | Add a button/action inside the tooltip to copy the terminal value |
| **Deep Resolution Fix** | Must Have | Ensure `resolveTerminalValue` handles numeric and object roots |
| **Success Toast** | Should Have | Show a visual confirmation when a value is copied |

## 5. Technical Approach 🏗️

- **Hook Update:** Update `useGlobalTokens.ts` to include `/tokens/global/generated/typography-scale.json` in the fetch queue.
- **State Management:** Add `mousePos` state to `TokenViewer` and update it via a throttled `onMouseMove` on the table.
- **Overlay Refactor:** Modify `InspectorOverlay` to use `fixed` positioning based on the dynamic mouse state.
- **Clipboard API:** Use `navigator.clipboard.writeText` for the copy functionality.

## 6. Success Criteria ✅

- [ ] Hovering over `{font.size.scale.0}` shows the resolved value `16px`.
- [ ] The inspector tooltip moves smoothly with the mouse cursor.
- [ ] Clicking the copy button in the tooltip puts the root value into the clipboard.
- [ ] No performance degradation from mouse tracking (use RequestAnimationFrame or throttling).

## 7. Estimated Timeline ⏳

- 1 Day.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/054-S1-IDEA-precision-token-inspector.md` to define the mouse-tracking and data loading schema.
