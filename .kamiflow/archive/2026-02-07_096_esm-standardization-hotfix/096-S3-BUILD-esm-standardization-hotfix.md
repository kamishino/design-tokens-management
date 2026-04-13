# 🔨 BUILD: ESM Import Standardization & Global Type Safety

**ID:** 096
**Type:** BUILD
**Slug:** esm-standardization-hotfix
**Status:** DRAFT
**Parent SPEC:** [096-S2-SPEC-esm-standardization-hotfix.md](./096-S2-SPEC-esm-standardization-hotfix.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/panels/FontExplorer.tsx`
    - `eslint.config.js`
    - Entire `src/` directory.
- **Current State:**
    - `FontExplorer.tsx` has a blocking `SyntaxError`.
    - Linter is currently too permissive about type imports.

## 2. Task List 📋

### Phase 1: Emergency Hotfix
- [ ] **Task 1.1: Fix `FontExplorer.tsx`.** Split the Chakra import into value and type statements.

### Phase 2: Configuration Update
- [ ] **Task 2.1: Update ESLint.** Add `@typescript-eslint/consistent-type-imports` rule.

### Phase 3: Global Refactor
- [ ] **Task 3.1: Automated Sweep.** Run `npx eslint . --fix`.
- [ ] **Task 3.2: Verification.** Verify app uptime and final lint report.

## 3. Detailed Execution Steps

### Step 1.1: FontExplorer fix
```typescript
import { 
  Box, VStack, HStack, Input, Text, 
  Heading, SimpleGrid, Button, Badge
} from "@chakra-ui/react";
import type { BoxProps } from "@chakra-ui/react";
```

### Step 2.1: ESLint update
Add the rule to the configuration object in `eslint.config.js`.

---

**Next:** Generate S4-HANDOFF.
