# Bridge: Token-Aware Lab Initialization

**Objective:** Implement Task 109 - Token-Aware Initialization.

**Instructions:**
1. Update `App.tsx` to pass the `currentPath` to `FloatingLab`.
2. In `FloatingLab.tsx`, use `getPrioritizedTokenMap` to build a lookup table for the current project.
3. Update all color and typography displays to fall back to the Token Graph values if no override exists. This fixes the "Morning Black" issue.

**Files:**
- `src/App.tsx`
- `src/components/playground/FloatingLab.tsx`

**Constraints:**
- Use `import type` for interfaces.
- Ensure the prioritized map reacts to `projectId` changes.
