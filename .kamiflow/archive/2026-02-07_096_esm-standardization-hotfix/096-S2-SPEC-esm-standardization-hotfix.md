# 📋 SPEC: ESM Import Standardization & Global Type Safety

**ID:** 096
**Type:** SPEC
**Slug:** esm-standardization-hotfix
**Status:** DRAFT
**Parent IDEA:** [096-S1-IDEA-esm-standardization-hotfix.md](./096-S1-IDEA-esm-standardization-hotfix.md)

---

## 1. Objective 🎯
Fix the runtime crash in `FontExplorer.tsx` and standardize import patterns across the project to adhere to strict ESM and `verbatimModuleSyntax` requirements.

## 2. User Stories 👤
- **As a Developer**, I want the linter to warn me if I'm importing a type as a value so I don't crash the app during development.
- **As a System**, I want strict boundaries between types and values to ensure optimized tree-shaking and runtime stability.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 ESLint Rule Configuration
Add to `rules`:
```javascript
"@typescript-eslint/consistent-type-imports": [
  "error",
  {
    "prefer": "type-imports",
    "fixStyle": "separate-type-imports"
  }
]
```

### 3.2 Correct Import Pattern
**Incorrect:**
```typescript
import { Box, BoxProps } from "@chakra-ui/react";
```
**Correct:**
```typescript
import { Box } from "@chakra-ui/react";
import type { BoxProps } from "@chakra-ui/react";
```

## 4. Acceptance Criteria ✅
- [ ] `FontExplorer.tsx` uses separate type imports.
- [ ] `eslint.config.js` is updated with strict type import rules.
- [ ] All components in `src/components/` pass linting without ESM syntax errors.
- [ ] App loads and functions correctly in browser.

## 5. Implementation Strategy 🏗️
- **Step 1: Emergency Repair**: Fix `FontExplorer.tsx` line 3.
- **Step 2: Rule Enforcement**: Update `eslint.config.js`.
- **Step 3: Mass Correction**: Run `npx eslint . --fix` to let the linter do the heavy lifting.
- **Step 4: Manual Audit**: Check for any complex imports the auto-fixer missed.

## 6. Edge Cases 🚩
- **Side-effect Imports**: Ensure CSS or Polyfill imports are not affected.
- **Third-party Libraries**: Some older libraries might not support `import type` correctly (rare in modern stacks).

---

**Next:** Generate S3-BUILD.
