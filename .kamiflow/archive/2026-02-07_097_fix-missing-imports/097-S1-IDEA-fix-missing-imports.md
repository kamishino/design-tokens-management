# 💡 IDEA: Restore Missing App Imports

**ID:** 097
**Type:** IDEA
**Slug:** fix-missing-imports
**Status:** APPROVED
**Chosen Option:** Option A (The Brain Restoration)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/App.tsx` (Confirmed missing imports).
- `src/hooks/usePersistentPlayground.ts` (Exists).
- `src/hooks/useTokenLoader.ts` (Exists).
- `src/hooks/useGlobalTokens.ts` (Exists).
- `src/components/studio/StudioView.tsx` (Exists).
- `src/components/docs/DocsPortal.tsx` (Exists).
- `src/components/playground/FloatingLab.tsx` (Exists).

✅ Functions Verified: 
- `App` component uses `usePersistentPlayground`, `useGlobalTokens`, `useTokenLoader`, `StudioView`, `DocsPortal`, and `FloatingLab` in its body and JSX.

⚠️ Assumptions Made: 
- Restoring these imports will immediately resolve the `ReferenceError`.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Restore full application functionality by re-importing the core components and hooks into `App.tsx` that were accidentally removed during the Task 096 refactor. This fix will strictly adhere to the new ESM `import type` standard.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Task 096's global cleanup in `App.tsx` was too aggressive, deleting the imports for critical hooks and views.
- **Why this option?** This is the only path to restore app stability.

## 3. Core Problem 🚩

- `Uncaught ReferenceError: usePersistentPlayground is not defined`.
- Application is in a crashed state.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Import Restoration** | Must Have | Re-add all 6 missing imports to `App.tsx`. |
| **ESM Compliance** | Must Have | Maintain `import type` for interfaces. |

## 5. Technical Approach 🏗️

- Use `replace` to add the missing import block to `App.tsx`.

## 6. Success Criteria ✅

- [ ] App launches without `ReferenceError`.
- [ ] No regressions in Studio or Explorer functionality.

## 7. Estimated Timeline ⏳

- 5 mins.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/097-S1-IDEA-fix-missing-imports.md` to create detailed specification.
