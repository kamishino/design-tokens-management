# 💡 IDEA: Strict Font Selection Logic

**ID:** 100
**Type:** IDEA
**Slug:** fix-font-selection-persistence
**Status:** APPROVED
**Chosen Option:** Option A (Strict Primary Match)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/FontExplorer.tsx` (Confirmed `.includes()` usage).

✅ Functions Verified: 
- `currentFamily`: Returns the full CSS font stack (e.g., `"Inter", sans-serif`).
- `isSelected`: Uses `currentFamily.includes(font.family)`, which matches fallback fonts in the stack.

⚠️ Assumptions Made: 
- Using strict equality on the first element of the stack is the desired UX behavior.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Resolve the "Sticky Selection" bug in the Typography Gallery. By switching from a broad inclusion check to a strict primary match, we ensure that only the typeface currently active at the top of the CSS stack shows visual feedback. This eliminates confusion and accurately reflects the rendered state of the design.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current system uses `.includes()` to check if a font is selected. Since we prepend new fonts to a stack (maintaining fallbacks), previous selections remained in the string and thus kept their "Selected" status. 
- **Why this option?** Option A is the technically correct fix. It respects the nature of CSS font stacks while providing clear, singular visual feedback to the user.

## 3. Core Problem 🚩

- Multiple fonts show checkmarks simultaneously.
- UI state doesn't "reset" when a new font is chosen for the same role.
- Visual hierarchy is broken because the "Active" font isn't uniquely identified.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Primary Match Logic** | Must Have | Only match the first family name in the stack. |
| **Strict Equality** | Must Have | Use `===` instead of `.includes()`. |
| **Stack Cleaning** | Must Have | Strip quotes and whitespace before comparison. |

## 5. Technical Approach 🏗️

- **Helper Function**: Implement `getPrimaryName(stack: string)` to isolate the first family.
- **Update Grid**: Refactor the `.map()` loop in `FontExplorer.tsx` to use the primary name for comparison.

## 6. Success Criteria ✅

- [ ] Selecting a new font immediately removes the checkmark from the previous font.
- [ ] Only one font per role (Heading/Body/Code) shows as selected in the gallery.

## 7. Estimated Timeline ⏳

- 10 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/100-S1-IDEA-fix-font-selection-persistence.md` to create detailed specification.
