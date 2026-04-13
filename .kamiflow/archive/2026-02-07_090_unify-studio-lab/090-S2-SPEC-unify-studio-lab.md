# 📋 SPEC: Unified Studio Lab Architecture

**ID:** 090
**Type:** SPEC
**Slug:** unify-studio-lab
**Status:** DRAFT
**Parent IDEA:** [090-S1-IDEA-unify-studio-lab.md](./090-S1-IDEA-unify-studio-lab.md)

---

## 1. Objective 🎯
Unify the Floating Lab into a single instance in `App.tsx`, resolve data missing in Studio mode, and implement RAM-only persistence for session tuning.

## 2. User Stories 👤
- **As a Designer**, I want to use the same powerful Lab everywhere in the Studio to tweak my templates.
- **As a Developer**, I want a clean architecture where global tools aren't duplicated.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 App State Extension
```typescript
interface AppState {
  inspectedTokens?: string[]; // Token IDs selected via Studio Inspect Mode
}
```

### 3.2 FloatingLab Prop Contract
- `filteredIds`: Provided by `App.tsx` based on Studio selection.
- `onClearFilter`: Callback to clear the selection in `App.tsx`.

## 4. Acceptance Criteria ✅
- [ ] `FloatingLab` renders once in `App.tsx` if `viewMode === 'studio'`.
- [ ] `StudioView` sends selected token IDs to `App.tsx`.
- [ ] `FloatingLab` displays real values for inspected tokens.
- [ ] `handleApply` in `FloatingLab` does NOT call the save API.

## 5. Implementation Strategy 🏗️
- **Refactor `App.tsx`**: Add `inspectedTokens` state and update rendering logic.
- **Refactor `StudioView.tsx`**: Replace local state/render with prop callbacks.
- **Refactor `FloatingLab.tsx`**: Update `handleApply` to be session-only.

## 6. Edge Cases 🚩
- **Empty Selection**: If `inspectedTokens` is undefined, the Lab shows the default semantic channels.
- **Switching Projects**: Ensure `inspectedTokens` is cleared when changing projects or exiting Studio.

---

**Next:** Generate S3-BUILD.
