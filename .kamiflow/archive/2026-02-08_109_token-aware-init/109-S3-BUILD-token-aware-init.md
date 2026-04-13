# 🔨 BUILD: Token-Aware Lab Initialization

**ID:** 109
**Type:** BUILD
**Slug:** token-aware-init
**Status:** DRAFT
**Parent SPEC:** [109-S2-SPEC-token-aware-init.md](./109-S2-SPEC-token-aware-init.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/App.tsx`
    - `src/components/playground/FloatingLab.tsx`
    - `src/utils/token-graph.ts` (Imported into Lab)
- **Current State:**
    - `FloatingLab` only checks `overrides`.
- **Pre-Task Verification:** 
    - [ ] Confirm `getPrioritizedTokenMap` correctly handles `/projects/` paths.

## 2. Task List 📋

### Phase 1: App Logic (`src/App.tsx`)
- [ ] **Task 1.1: Pass project path.**
    - Pass `currentPath` to `FloatingLab` component.

### Phase 2: Lab Logic (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 2.1: Implement Priority Map.**
    - Import `getPrioritizedTokenMap` from `../../utils/token-graph`.
    - Create `prioritizedMap` memo.
- [ ] **Task 2.2: Implement Resolution Helper.**
    - Create `getEffectiveValue(cssVar, tokenKey, defaultVal)`.
- [ ] **Task 2.3: Update Bindings.**
    - Colors: Use helper for `bg` and `text`.
    - Typography: Use helper for `Ratio`.
    - Fonts: Use helper for `getShortName`.

### Phase 3: Validation
- [ ] **Task 3.1: Verify "Pre-warmed" state.** Confirm colors load correctly without overrides.
- [ ] **Task 3.2: Verify Overrides.** Ensure changes still work and take precedence.

---

**Next:** Execution.
