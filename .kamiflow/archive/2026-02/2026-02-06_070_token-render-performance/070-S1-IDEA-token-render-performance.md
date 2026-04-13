# 💡 IDEA: Performance Overhaul: Memoized Token Rendering

**ID:** 070
**Type:** IDEA
**Slug:** token-render-performance
**Status:** APPROVED
**Chosen Option:** Option A (The Memoized Row)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/docs/TokenTable.tsx`: Main rendering loop identified.
- `src/components/TokenViewer.tsx`: Source of `editMode` state and handlers.

✅ **Functions Verified:**
- `TokenTable`: Current implementation maps directly to inline `Table.Row`.
- `useCallback`: Not currently used for handlers passed to `TokenTable`.

⚠️ **Assumptions Made:**
- Memoizing individual rows will significantly reduce the reconciliation cost of 100+ complex UI elements (swatches, lineage popovers, copy groups).
- Handlers (`onEdit`, `onDelete`) are causing the entire list to re-render because they are recreated on every parent render.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the Token Viewer into a high-performance interactive grid by implementing granular memoization. By isolating each token into its own optimized rendering unit and ensuring that mode-switching events are handled with stable callback references, we eliminate the perceptible lag during View/Manage transitions, providing a professional-grade design system experience.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported lag during mode switching despite having a low token count (<100) and a high-spec machine. This indicates a "Recalculation Storm" where React is unnecessarily rebuilding the entire table tree.
- **Why this option?** Option A addresses the root cause: component lifecycle overhead. By memoizing the rows, we tell React to *only* re-render a row if its specific token data or the global `editMode` changed, which is 10x more efficient than rebuilding 100 rows from scratch.

## 3. Core Problem 🚩

- **Reconciliation Lag:** Switching modes triggers a massive UI change (icons replacing copy buttons) that locks the UI thread.
- **Unstable Callbacks:** Every time `TokenViewer` renders, new function instances are created for handlers, forcing the entire table to re-evaluate.
- **DOM Churn:** High volume of component unmounts/mounts during state toggle.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **TokenRow Extraction** | Must Have | Move row logic to a standalone component. |
| **Granular Memoization** | Must Have | Wrap `TokenRow` in `React.memo`. |
| **Callback Stability** | Must Have | Wrap `handleEdit`, `handleDelete` in `useCallback`. |
| **Prop Optimization** | Should Have | Minimize props passed to the row to basic types. |

## 5. Technical Approach 🏗️

1. **Component Split:** Create `TokenRow.tsx` (or an internal component) within `TokenTable.tsx`.
2. **Memoization:** 
   - Wrap the new row component in `memo` with a custom comparison function (or rely on shallow props).
   - Use `useCallback` in `TokenViewer.tsx` for all interaction props.
3. **Refactor Table Loop:** Update `TokenTable` to map to `<TokenRow />` instead of raw JSX.
4. **Profiling:** (Internal) Verify that switching `editMode` no longer triggers re-renders for unchanged tokens.

## 6. Success Criteria ✅

- [ ] View/Manage mode switch feels instantaneous.
- [ ] Row hover/mouse-move events do not trigger parent table re-renders.
- [ ] High frame-rate maintained during rapid mode toggling.

## 7. Estimated Timeline ⏳

0.5 Days (Refactor + Verification).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/070-S1-IDEA-token-render-performance.md` to create detailed specification.
