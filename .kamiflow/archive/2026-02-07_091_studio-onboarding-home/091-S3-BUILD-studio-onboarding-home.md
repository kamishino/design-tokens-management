# 🔨 BUILD: Studio Onboarding & Project Home

**ID:** 091
**Type:** BUILD
**Slug:** studio-onboarding-home
**Status:** DRAFT
**Parent SPEC:** [091-S2-SPEC-studio-onboarding-home.md](./091-S2-SPEC-studio-onboarding-home.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/App.tsx`
    - `src/components/studio/StudioView.tsx`
    - `src/components/playground/FloatingLab.tsx`
- **Current State:**
    - `App.tsx` has `selectedProject` state.
    - `StudioView` has `LuScanEye` button but no instructions.
    - `FloatingLab` is data-hungry and crashes or goes empty without props.

## 2. Task List 📋

### Phase 1: Core Logic & State (`src/App.tsx`)
- [ ] **Task 1.1: Recent Projects Logic.** Create `useRecentProjects` hook or logic to manage `localStorage` array.
- [ ] **Task 1.2: Lift Selection.** Pass `manifest`, `selectedProject`, and `setSelectedProject` down to `StudioView`.
- [ ] **Task 1.3: Track Visit.** Call `trackVisit` whenever `selectedProject` changes.

### Phase 2: Studio UI (`src/components/studio/StudioView.tsx`)
- [ ] **Task 2.1: Toolbar Picker.** Integrate a project dropdown into the `StudioView` toolbar.
- [ ] **Task 2.2: Instruction Banner.** Render a blue info banner at the top when `isInspectMode` is true.

### Phase 3: Lab Home (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 3.1: Guard Logic.** If `!projectId`, return `<StudioHome />`.
- [ ] **Task 3.2: StudioHome Component.** Display "Recent Projects" list using the keys passed from `App`.

## 3. Detailed Execution Steps

### Step 1.1: `useRecentProjects` logic
```typescript
const [recentProjects, setRecentProjects] = useState<string[]>([]);
const trackProject = (key: string) => {
  setRecentProjects(prev => [key, ...prev.filter(k => k !== key)].slice(0, 3));
};
```

---

**Next:** Generate S4-HANDOFF.
