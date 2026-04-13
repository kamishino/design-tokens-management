# 🔨 BUILD: UI Simplification & Unified Tuning Controls

**ID:** 092
**Type:** BUILD
**Slug:** ui-simplification-unification
**Status:** DRAFT
**Parent SPEC:** [092-S2-SPEC-ui-simplification-unification.md](./092-S2-SPEC-ui-simplification-unification.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/TokenViewer.tsx`: Main Header.
    - `src/components/studio/StudioView.tsx`: Studio Toolbar.
    - `src/components/playground/FloatingLab.tsx`: Action Center.
    - `src/App.tsx`: State Bridge.
- **Current State:**
    - `TokenViewer` has `onToggleLab` and `resetOverrides` props.
    - `FloatingLab` is missing the reset callback.

## 2. Task List 📋

### Phase 1: Header Stripping
- [ ] **Task 1.1: Cleanup `TokenViewer.tsx`.** Remove Lab toggle and Reset button. Remove `onToggleLab` from props.
- [ ] **Task 1.2: Cleanup `StudioView.tsx`.** Remove "View Documentation" button.

### Phase 2: Action Relocation
- [ ] **Task 2.1: Update `FloatingLab.tsx`.** Add `onReset` prop. Add button next to "Apply".
- [ ] **Task 2.2: Update `App.tsx`.** Remove `onToggleLab` from `TokenViewer`. Pass `onReset` and `hasOverrides` to `FloatingLab`.

## 3. Detailed Execution Steps

### Step 2.1: Floating Lab UI
```tsx
<HStack gap={3}>
  <Button size="sm" variant="ghost" colorScheme="red" onClick={onReset} disabled={!hasOverrides}>
    Reset
  </Button>
  <Button size="sm" colorScheme="blue" onClick={handleApply}>
    Apply
  </Button>
</HStack>
```

---

**Next:** Generate S4-HANDOFF.
