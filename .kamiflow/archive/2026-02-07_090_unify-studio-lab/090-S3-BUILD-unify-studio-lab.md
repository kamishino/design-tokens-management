# 🔨 BUILD: Unified Studio Lab Architecture

**ID:** 090
**Type:** BUILD
**Slug:** unify-studio-lab
**Status:** DRAFT
**Parent SPEC:** [090-S2-SPEC-unify-studio-lab.md](./090-S2-SPEC-unify-studio-lab.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/App.tsx`: Main state owner.
    - `src/components/studio/StudioView.tsx`: Inspect source.
    - `src/components/playground/FloatingLab.tsx`: The tool.
- **Current State:**
    - Redundant renders in `App` and `StudioView`.
    - `App.tsx` Lab has all props but no filter logic.
    - `StudioView.tsx` Lab has filter logic but no props.

## 2. Task List 📋

### Phase 1: State Lifting (`src/App.tsx`)
- [ ] **Task 1.1: Add `inspectedTokens` state.**
- [ ] **Task 1.2: Update visibility logic.** Set `isLabActuallyVisible = viewMode === 'studio'`.
- [ ] **Task 1.3: Update Lab Props.** Pass `filteredIds` and `onClearFilter` to the global `FloatingLab`.

### Phase 2: Studio Cleanup (`src/components/studio/StudioView.tsx`)
- [ ] **Task 2.1: Lift Inspect Logic.** Convert `inspectedTokens` to a prop/callback pattern.
- [ ] **Task 2.2: Remove Lab.** Delete the `FloatingLab` import and JSX render.

### Phase 3: Tool Refinement (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 3.1: RAM-Only Apply.** Comment out/Remove the fetch call in `handleApply`. Add a success toast for "Session Applied".

## 3. Detailed Execution Steps

### Step 1.2: App.tsx Visibility
```typescript
const isLabActuallyVisible = viewMode === 'studio';
```

### Step 3.1: FloatingLab Apply
```typescript
const handleApply = async () => {
  toaster.success({
    title: "Session Applied",
    description: "Changes are active in your current session!",
  });
};
```

---

**Next:** Generate S4-HANDOFF.
