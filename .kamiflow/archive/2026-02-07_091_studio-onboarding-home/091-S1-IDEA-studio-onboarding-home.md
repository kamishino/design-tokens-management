# 💡 IDEA: Studio Onboarding & Project Home

**ID:** 091
**Type:** IDEA
**Slug:** studio-onboarding-home
**Status:** APPROVED
**Chosen Option:** Option B + Recent Projects (Home Screen)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/App.tsx` (Root state owner)
- `src/components/studio/StudioView.tsx` (Studio Toolbar owner)
- `src/components/playground/FloatingLab.tsx` (Tool UI owner)

✅ Functions Verified: 
- `App.tsx` currently guards Lab visibility with `selectedProject`.
- `FloatingLab` lacks an "Empty State".
- `StudioView` lacks a project selector.

⚠️ Assumptions Made: 
- We can use `localStorage` to track "Recent Projects" without modifying the backend.
- Adding a selector to the Studio Toolbar is acceptable UX.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the currently "silent" Studio entry into a welcoming **"Studio Home"** experience. If no project is selected, the Floating Lab will act as a **Dashboard**, presenting the user with **Recent Projects** and a clear **Select Project** prompt. When Inspect Mode is active, clear instructions will appear to guide the designer.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user felt the system was "broken" because the Lab disappeared without a project. Clicks in Inspect Mode did nothing because the target was invisible.
- **Why this option?** This approach bridges the "Silent Guard" gap by turning the empty state into a high-value "Home Screen" while providing the necessary hand-holding for the Inspector feature.

## 3. Core Problem 🚩

- Invisible tools when entering Studio without a pre-selected project.
- No way to select a project *inside* the Studio (forces user to exit).
- "Inspect Mode" lacks user instructions, leading to "nothing happened" frustration.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Lab Home Screen** | Must Have | If `selectedProject` is empty, show "Project Home" in the Lab. |
| **Recent Projects** | Must Have | Display last 3 visited projects in the Lab Home. |
| **Toolbar Project Picker** | Must Have | Dropdown in Studio Toolbar to switch context on the fly. |
| **Inspector Instructions** | Must Have | Clear banner when Inspect Mode is active: "Click highlighted element". |
| **Recent Persistence** | Should Have | Track project visits in `localStorage`. |

## 5. Technical Approach 🏗️

- **App.tsx State:**
    - Initialize `recentProjects` from `localStorage`.
    - Update visibility guard: `isLabActuallyVisible = (viewMode === 'studio')`.
    - Pass `setSelectedProject` and `manifest` to `StudioView`.
- **StudioView.tsx:**
    - Add a `Select` component to the toolbar using the `manifest`.
    - Add a `Alert` or `Banner` at the top when `isInspectMode` is true.
- **FloatingLab.tsx:**
    - If `projectId` is empty, render the **"Studio Home"** UI.
    - Home UI features: "Pick a project to start tuning", List of clickable project names.

## 6. Success Criteria ✅

- [ ] Entering Studio without a project shows the "Project Home" bar.
- [ ] Switching project in Toolbar updates the Bar instantly.
- [ ] Activating Inspect Mode shows clear text: "Click an outlined element".
- [ ] "Recent Projects" list correctly populates based on history.

## 7. Estimated Timeline ⏳

- 1 hour.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/091-S1-IDEA-studio-onboarding-home.md` to create detailed specification.
