# 🌉 HANDOFF: ESM Import Standardization & Global Type Safety

**ID:** 096
**Type:** HANDOFF
**Slug:** esm-standardization-hotfix
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Fix the runtime crash and implement project-wide enforcement of strict type imports.

## 2. Context Package 📦
- **S1-IDEA:** [096-S1-IDEA-esm-standardization-hotfix.md](./096-S1-IDEA-esm-standardization-hotfix.md)
- **S2-SPEC:** [096-S2-SPEC-esm-standardization-hotfix.md](./096-S2-SPEC-esm-standardization-hotfix.md)
- **S3-BUILD:** [096-S3-BUILD-esm-standardization-hotfix.md](./096-S3-BUILD-esm-standardization-hotfix.md)

## 3. Constraints 🔒
- **App Availability:** This is an emergency hotfix. Restore app first.
- **ESM Strictness:** Do not bypass `verbatimModuleSyntax`.

## 4. The Battle Plan 🔨

1.  **Repair `FontExplorer.tsx`**: Separate `BoxProps` from the value import.
2.  **Configure Linter**: Add `consistent-type-imports` to `eslint.config.js`.
3.  **Refactor Codebase**: Run auto-fixer.
4.  **Validate**: Ensure the `SyntaxError` is gone.

---

**Execution starts now.**
