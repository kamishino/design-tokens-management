# 💡 IDEA: Live Reference Swatch & Inspector

**ID:** 069
**Type:** IDEA
**Slug:** live-reference-swatch
**Status:** APPROVED
**Chosen Option:** Option B (The Intelligent Inspector)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/utils/token-graph.ts`: `resolveTerminalValue` logic verified for reuse.
- `src/components/explorer/TokenEditModal.tsx`: Current swatch logic uses `!value.includes('{')`, which we will expand.

✅ **Functions Verified:**
- `resolveTerminalValue`: Confirmed it follows reference chains recursively.

✅ **Dependencies Verified:**
- `culori`: Existing dependency for color string validation.

⚠️ **Assumptions Made:**
- Hierarchy Priority: Current File/Project > Current Client > Global.
- "Help Text" should appear below the Value input to provide immediate feedback on resolution status.

🚫 **Hallucination Risks:** None. Logic builds upon established graph utilities.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Bring "Studio Intelligence" to the Edit Modal. Users should see an accurate color swatch regardless of whether they typed a hex code or a complex reference chain. By implementing a hierarchy-aware resolver (Project > Client > Global), we ensure the preview matches the final build, while helpful status text alerts the user to broken references or invalid color formats.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You noted that swatches disappear for references. You want them restored with a priority system (Project > Client > Global) and a fallback help text for errors.
- **Why this option?** Option B provides the most informative feedback loop. It doesn't just show the color; it explains *where* the color is coming from or *why* it's not showing, preventing "Ghost" bugs in the token library.

## 3. Core Problem 🚩

- **Visual Disconnect:** Users lose visual confirmation as soon as they link a token.
- **Ambiguity:** It's unclear which token "wins" if an override exists.
- **Silent Failures:** Typoing a reference results in a broken UI without explanation.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Live Resolver** | Must Have | Resolve `{ref}` to hex in real-time. |
| **Hierarchy Logic** | Must Have | Current Project > Client > Global. |
| **Status Help Text** | Must Have | "Linked to..." or "⚠️ Broken reference." |
| **Auto-Hide Swatch** | Must Have | Hide box if resolution fails. |
| **Color Validation** | Should Have | Use `culori` to verify the final string. |

## 5. Technical Approach 🏗️

1. **Hierarchy Helper:** Update or wrap `resolveTerminalValue` to accept a prioritized token map.
2. **Modal Refactor:** In `TokenEditModal.tsx`, implement a `useMemo` that calculates `resolvedColor` and `resolutionStatus`.
3. **UI Sync:** 
   - Update the Swatch `Box` to render if `resolvedColor` is valid.
   - Add a `Field.HelperText` that dynamically updates based on the status.

## 6. Success Criteria ✅

- [ ] Swatch shows the correct color when a valid reference is selected.
- [ ] Swatch correctly reflects Client overrides (over Global base).
- [ ] Typing an invalid reference (e.g. `{color.nonexistent}`) hides the swatch and shows an error message.

## 7. Estimated Timeline ⏳

0.5 Days (Logic + UI refinement).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/069-S1-IDEA-live-reference-swatch.md` to create detailed specification.
