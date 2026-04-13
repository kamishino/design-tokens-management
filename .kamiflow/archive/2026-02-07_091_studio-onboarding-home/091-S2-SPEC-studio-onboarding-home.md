# 📋 SPEC: Studio Onboarding & Project Home

**ID:** 091
**Type:** SPEC
**Slug:** studio-onboarding-home
**Status:** DRAFT
**Parent IDEA:** [091-S1-IDEA-studio-onboarding-home.md](./091-S1-IDEA-studio-onboarding-home.md)

---

## 1. Objective 🎯
Implement a robust onboarding and context-switching experience in the Studio by adding a project picker, instructions for Inspect Mode, and a "Home Screen" for the Floating Lab.

## 2. User Stories 👤
- **As a User**, I want to be prompted to select a project when I enter the Studio so I can start editing.
- **As a Designer**, I want to see my recent work at a glance to quickly resume my sessions.
- **As a Newcomer**, I want clear instructions on how to use "Inspect Mode" so I don't get lost.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Recent Projects Store
- **Key:** `kami_recent_projects`
- **Format:** `string[]` (Array of project keys).
- **Max length:** 3.

### 3.2 Component Props Extension
- **StudioView**: Needs `manifest`, `selectedProject`, `onProjectChange`.
- **FloatingLab**: Needs `manifest`, `recentProjects`, `onProjectSelect`.

## 4. Acceptance Criteria ✅
- [ ] `FloatingLab` renders an "Empty State" if `projectId` is missing.
- [ ] Empty State displays a list of "Recent Projects" fetched from `localStorage`.
- [ ] Studio Toolbar contains a functioning project selector.
- [ ] Inspect Mode displays an instructional banner: "Click any outlined element to view its tokens".

## 5. Implementation Strategy 🏗️
- **Refactor `App.tsx`**:
  - Implement `trackProjectVisit(key)` utility.
  - Pass manifest and selection handlers to StudioView.
- **Update `StudioView.tsx`**:
  - Add `ProjectSelector` to the toolbar.
  - Add `InstructionBanner` (Blue bar below toolbar).
- **Update `FloatingLab.tsx`**:
  - Add `HomeView` sub-component.
  - Implement selection fallback logic.

## 6. Edge Cases 🚩
- **No Recents**: Show "Select a project from the menu above" if `localStorage` is empty.
- **Manifest Loading**: Ensure the picker waits for the manifest to be available.

---

**Next:** Generate S3-BUILD.
