# 💡 IDEA: Reference Picker Clean-up (Dangling Brace Removal)

**ID:** 068
**Type:** IDEA
**Slug:** reference-cleanup-fix
**Status:** APPROVED
**Chosen Option:** Option A (The Event-Based Cleaner)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/TokenEditModal.tsx`: Contains the `PopoverRoot` and its `onOpenChange` handler.

✅ **Functions Verified:**
- `onOpenChange`: Currently only updates the `isPickerOpen` state.

⚠️ **Assumptions Made:**
- Users don't want an invalid `{` character remaining in their design token values if they decide not to select a reference.
- Trimming should only target the very last character if it is an opening brace.

🚫 **Hallucination Risks:** None. This is a targeted state-synchronization refinement.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Polish the Token Editor's UX by automatically cleaning up "dangling" reference triggers. If a user opens the Reference Picker (via the Link Icon or manual typing) but closes it without making a selection, the system will instantly remove the trailing `{` character. This maintains a valid, tidy value field and prevents syntax errors in the final JSON output.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You requested that the `{` should be "turned off" (removed) if nothing is filled in after clicking the Link Icon.
- **Why this option?** Option A is the most accurate and non-intrusive. By hooking into the Popover's close event, we catch all exit scenarios (clicks, keyboard escapes, etc.) and ensure the data remains clean without requiring extra user clicks.

## 3. Core Problem 🚩

- **Invalid Syntax:** A trailing `{` is not a valid CSS or JSON value and will break downstream builds.
- **Visual Clutter:** It leaves "unfinished" data in the form if the user changes their mind.
- **Manual Friction:** Users currently have to manually backspace to remove the trigger they didn't use.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Close Detection** | Must Have | Listen for `open === false` in `onOpenChange`. |
| **Trailing Brace Trim** | Must Have | Strip `{` only if it's the final character. |
| **State Sync** | Must Have | Ensure `setValue` is called to reflect the change. |

## 5. Technical Approach 🏗️

1.  **Event Enhancement:** Update the `onOpenChange` callback in `src/components/explorer/TokenEditModal.tsx`.
2.  **Logic Implementation:**
    ```typescript
    if (!details.open && value.endsWith('{')) {
      setValue(prev => prev.slice(0, -1));
    }
    ```
3.  **Ref Search Sync:** Ensure `refSearch` is also cleared when closing to prevent state stale-ness.

## 6. Success Criteria ✅

- [ ] Click Link Icon -> `{` appears -> Click outside -> `{` is gone.
- [ ] Type `{` -> Picker opens -> Press Escape -> `{` is gone.
- [ ] Type `16px{` -> Picker opens -> Click outside -> `16px` remains (only brace is removed).

## 7. Estimated Timeline ⏳

15 Minutes (Small UI Polish).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/068-S1-IDEA-reference-cleanup-fix.md` to create detailed specification.
