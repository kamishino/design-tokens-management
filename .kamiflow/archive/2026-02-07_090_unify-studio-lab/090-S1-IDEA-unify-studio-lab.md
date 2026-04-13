# 💡 IDEA: Unified Studio Lab Architecture

**ID:** 090
**Type:** IDEA
**Slug:** unify-studio-lab
**Status:** APPROVED
**Chosen Option:** Option B (The Dumb Studio)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/App.tsx` (Current global Lab owner)
- `src/components/studio/StudioView.tsx` (Current duplicate Lab owner)
- `src/components/playground/FloatingLab.tsx` (The component to be unified)

✅ Functions Verified: 
- `App.tsx` renders `FloatingLab` if `selectedProject` and `isLabActuallyVisible` are true.
- `StudioView.tsx` renders its own `FloatingLab` with local `inspectedTokens` state but NO token data.

⚠️ Assumptions Made: 
- Lifting `inspectedTokens` to `App.tsx` will allow the global Lab to respond to clicks inside the Studio.
- The user wants the "Apply" button to provide feedback but NOT save to the filesystem (RAM-only).

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Eliminate the "Double Lab" redundancy and fix the "Hollow Lab" data bug. By unifying the Floating Lab into a single instance managed by `App.tsx`, we ensure it always has access to the full token dataset and state. The Studio will now act as a "Signal Provider," sending inspection data back to the App to filter the Lab.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** We have two labs fighting for the same Portal space. One has the data (App), the other has the filter (Studio). The user was interacting with the filtered-but-empty one. Unifying them is the only way to get both data and filters in one UI.
- **Why this option?** Option B follows the "Single Source of Truth" principle. `App` handles global tools, while `Studio` focuses on the canvas.

## 3. Core Problem 🚩

- Duplicate `FloatingLab` instances in Studio Mode.
- No token data in the Studio's local Lab.
- "Apply" button attempts to save to disk when the user only wants RAM-persistence.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Lab Unification** | Must Have | Remove Lab from `StudioView`, manage visibility in `App.tsx`. |
| **State Lifting** | Must Have | Move `inspectedTokens` state to `App.tsx` or provide a callback. |
| **Studio-Only Lab** | Must Have | Restrict Lab visibility to Studio Mode (per user request). |
| **RAM-Only Apply** | Must Have | Update `handleApply` to skip the API call and just show success. |

## 5. Technical Approach 🏗️

- **App.tsx Update:**
    - Initialize `inspectedTokens` state.
    - Render `FloatingLab` ONLY when `viewMode === 'studio'`.
    - Pass `inspectedTokens` as `filteredIds` to the Lab.
- **StudioView.tsx Update:**
    - Accept `onInspectChange` prop.
    - Remove the local `FloatingLab` and `IconButton` logic.
    - Trigger `onInspectChange` when elements are clicked in Inspect Mode.
- **FloatingLab.tsx Update:**
    - Disable or refactor the `/api/save-token` call in `handleApply`.

## 6. Success Criteria ✅

- [ ] Only ONE Floating Lab appears in Studio Mode.
- [ ] Inspecting a button in Studio shows the *real* values in the Lab.
- [ ] No Lab appears in Explorer mode (per user choice).
- [ ] Clicking "Apply" shows a success toast but makes no network request.

## 7. Estimated Timeline ⏳

- 45 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/090-S1-IDEA-unify-studio-lab.md` to create detailed specification.
