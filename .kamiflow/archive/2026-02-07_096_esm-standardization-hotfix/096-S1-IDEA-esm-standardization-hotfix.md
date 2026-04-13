# 💡 IDEA: ESM Import Standardization & Global Type Safety

**ID:** 096
**Type:** IDEA
**Slug:** esm-standardization-hotfix
**Status:** APPROVED
**Chosen Option:** Option C (The ESM Standardization)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/panels/FontExplorer.tsx` (Contains mixed value/type imports from @chakra-ui/react).
- `tsconfig.app.json` (Confirmed `verbatimModuleSyntax: true` is active).
- `eslint.config.js` (Linter needs stricter rules for type imports).

✅ Functions Verified: 
- `FontExplorer.tsx`: Line 3 imports `BoxProps` as a value, which fails in strict ESM environments.

⚠️ Assumptions Made: 
- Other components likely have similar "Ghost Imports" where types are imported as values.
- Enabling `@typescript-eslint/consistent-type-imports` will automate detection and prevention.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Eliminate runtime crashes caused by ESM import violations once and for all. By enforcing strict separation between **Value Imports** (Components, Utils) and **Type Imports** (Interfaces, Props) across the entire project, we ensure that our development environment remains stable and our production bundles remain lean.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The app crashed because `BoxProps` was imported as a value. Since `tsconfig.app.json` already has `verbatimModuleSyntax` enabled, the runtime environment expects strict adherence to ESM standards. 
- **Why this option?** Option C was chosen to not only fix the immediate crash but to upgrade the project's infrastructure. By adding strict linting rules and refactoring the codebase, we prevent this category of bugs from ever returning.

## 3. Core Problem 🚩

- Runtime `SyntaxError` in Vite due to types being imported as values.
- Inconsistent import patterns across the component library.
- Lack of automated linter enforcement for ESM type safety.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **FontExplorer Fix** | Must Have | Immediate surgical fix to restore app availability. |
| **Strict Lint Rules** | Must Have | Enable `@typescript-eslint/consistent-type-imports` in `eslint.config.js`. |
| **Project-wide Sweep** | Must Have | Identify and fix all mixed imports in the `src/` directory. |
| **Refactor Tooling** | Should Have | Use `eslint --fix` where possible to automate the refactor. |

## 5. Technical Approach 🏗️

- **Hotfix:** Update `src/components/playground/panels/FontExplorer.tsx` immediately.
- **Config:** Modify `eslint.config.js` to add the `consistent-type-imports` rule.
- **Cleanup:** Run a global lint and fix session.
- **Validation:** Verify the app loads without `SyntaxError` and `npm run lint` passes.

## 6. Success Criteria ✅

- [ ] App launches without console errors.
- [ ] Linter enforces `import type` for all TypeScript interfaces/types.
- [ ] No more "requested module does not provide an export" errors.

## 7. Estimated Timeline ⏳

- 1 hour (Config + Automated refactor + Verification).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/096-S1-IDEA-esm-standardization-hotfix.md` to create detailed specification.
