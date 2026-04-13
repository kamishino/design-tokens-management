# 💡 IDEA: Smart Reference Overrider

**ID:** 067
**Type:** IDEA
**Slug:** smart-reference-overrider
**Status:** APPROVED
**Chosen Option:** Option B (The Smart Overrider)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/TokenEditModal.tsx`: Controls the Value input and reference selection.

✅ **Functions Verified:**
- `handleSelectReference`: Identified as the injection point.

⚠️ **Assumptions Made:**
- Users occasionally want to revert if they realize they clicked the wrong token or want to see the original hex code again.
- The "Restore" button will be transient (clears on save or manual re-edit).

🚫 **Hallucination Risks:** None. Logic is a state-based UI improvement.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Improve the precision of token management by implementing a "Smart Override" logic. When a user selects a reference token, the UI will automatically clear any previous literal values (preventing "junk" concatenation) and provide a helpful "Restore" utility to revert to the original value if needed. This ensures that reference tokens are always clean, valid W3C paths.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You noted that selecting a reference results in messy strings like `0ms{duration.0}`. You want total replacement but with a way to undo.
- **Why this option?** Option B provides a high-fidelity "Pro-tool" experience. It assumes the user's intent is to replace the value with a reference but respects the original data by keeping it in temporary memory, reducing the fear of "destructive" changes.

## 3. Core Problem 🚩

- **Invalid Values:** Concatenting references with literals (`#fff{color.base.white}`) results in invalid CSS and Style Dictionary build errors.
- **Manual Cleanup:** Users have to manually backspace the old value before or after selecting a reference.
- **Fear of Loss:** Users may be hesitant to replace a complex value with a reference if they haven't memorized the original.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Atomic Injection** | Must Have | Clear input and set to `{tokenName}` on select. |
| **Original Value Cache** | Must Have | Store the literal value in temporary state before replacement. |
| **Restore UI Button** | Must Have | Display a small button below the input to revert. |
| **Transient State** | Must Have | Clear the restore button if the user starts typing manually. |

## 5. Technical Approach 🏗️

1. **State Addition:** Add `originalValue` string state to `TokenEditModal.tsx`.
2. **Logic Update:**
   - In `handleSelectReference`, check if current value is a literal (no braces).
   - If so, save it to `originalValue`.
   - Set current value to `{tokenName}`.
3. **UI Integration:**
   - Conditionally render a small `Button` or `Badge` below the Value input if `originalValue` is not empty.
   - Bind it to a `handleRestore` function.
4. **Cleanup Logic:** Reset `originalValue` inside `handleValueChange` if the user types a new character.

## 6. Success Criteria ✅

- [ ] Selecting `color.blue.500` replaces `#0000ff` entirely with `{color.blue.500}`.
- [ ] A "Restore: #0000ff" button appears immediately after selection.
- [ ] Clicking "Restore" reverts the input to `#0000ff` and hides the button.

## 7. Estimated Timeline ⏳

0.5 Days (UX refinement).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/067-S1-IDEA-smart-reference-overrider.md` to create detailed specification.
