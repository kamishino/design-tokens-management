# 🔨 BUILD PLAN: Standardize Manifest Schema & Refactor Any

**ID:** 045
**Type:** BUILD
**Slug:** standardize-manifest-schema
**Parent:** 045-S2-SPEC-standardize-manifest-schema.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Contains local `interface Manifest`.
  - `src/components/explorer/FileExplorer.tsx`: Receives `manifest: any`.
  - `src/components/playground/FloatingLab.tsx`: Receives `overrides: Record<string, any>`.
  - `src/schemas/tokens.ts`: Contains existing Zod primitives.
- **Key Discovery:** The most critical risk is refactoring `overrides`. It is used extensively with string-key access and direct type casting (e.g., `Number()`). Centralizing this in `src/schemas/manifest.ts` is essential for consistency.
- **Side-Effect Risk:** **High** - Tightening types for `overrides` will trigger TS errors in dozens of locations that rely on implicit defaults or `any`.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Validating the `ManifestSchema` and `TokenValue` union against actual data is critical to prevent runtime crashes during the switch from `any`.

---

## 🎯 RISK & STRATEGY

### Risk Score: 18/30 (MEDIUM-HIGH)

- **Data Loss Risk:** 0 - No impact on source JSON files.
- **Breaking Changes:** 8 - Modifies props and signatures across the entire UI hierarchy.
- **Blast Radius:** 10 - Affects everything from manifest loading to individual visualizers.

### ⚡ Execution Strategy

- **Critical Path (Sequential):** Create `manifest.ts` (Schemas) -> Refactor Hooks -> Refactor Utils -> Refactor Components.
- **Parallel Tracks:** Schema validation unit tests can be written independently.

---

## 🔨 Implementation Task List

### Phase 1: Foundation (Schemas) 🧱

- [ ] **Task 1.1: Create Central Manifest Schema**
  - **Goal:** Establish a single source of truth for system metadata.
  - **Files:** `src/schemas/manifest.ts` (New)
  - **TDD:** `src/schemas/manifest.test.ts`
  - **Action:** Define Zod schemas for `ClientProfile`, `Project`, and `Manifest` according to SPEC.
- [ ] **Task 1.2: Define Global Type Unions**
  - **Goal:** Replace `any` for token values.
  - **Files:** `src/schemas/manifest.ts`
  - **Action:** Export `TokenValue`, `TypographyValue`, and `TokenOverrides` interfaces.

### Phase 2: Core Hooks & Utils Refactor 🧠

- [ ] **Task 2.1: Refactor Custom Hooks**
  - **Goal:** Tighten input/output types for core hooks.
  - **Files:** `src/hooks/useColorSync.ts`, `src/hooks/useRecentColors.ts`, `src/hooks/useTokenLoader.ts`.
  - **Action:** Replace `any` with `ColorCoordinates`, `string[]`, and `Manifest` types.
- [ ] **Task 2.2: Refactor Token Utilities**
  - **Goal:** Eliminate `any` in token grouping and path tree logic.
  - **Files:** `src/utils/token-grouping.ts`, `src/utils/path-tree.ts`.
  - **Action:** Use `TokenDoc[]` and `FileNode[]`.

### Phase 3: UI Component Refactor (The Big Clean) 🎨

- [ ] **Task 3.1: Refactor TokenViewer & Explorer**
  - **Goal:** Apply the new schema to main UI components.
  - **Files:** `src/components/TokenViewer.tsx`, `src/components/explorer/FileExplorer.tsx`.
  - **Action:** Import `Manifest` from central schemas and remove local interfaces.
- [ ] **Task 3.2: Refactor Playground & Visualizers**
  - **Goal:** Tighten types for the playground state.
  - **Files:** `src/components/playground/FloatingLab.tsx`, `src/components/visualizers/*.tsx`.
  - **Action:** Replace `Record<string, any>` with `TokenOverrides`. Implement safe casting for complex types like Typography.

### Phase 4: Quality Gate & Validation ✨

- [ ] **Task 4.0: Execute Validation Loop** (MANDATORY)
  - **Protocol:** Follow `@.gemini/rules/flow-validation.md`
- [ ] **Task 4.1: Final Lint Check** (Ensure all 'any' usages are addressed)
- [ ] **Task 4.2: Module Size Validation** (< 300 lines)
- [ ] **Task 4.3: Git Commit**

---

## 💡 Skill Opportunities
- **Pattern:** Zod-to-TypeScript Bridge
- **Suggested Skill:** `kamiflow-zod-types`
- **Pattern:** Discriminated Unions for State
- **Suggested Skill:** `kamiflow-state-modeling`
