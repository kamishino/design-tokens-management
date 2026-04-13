# 💡 IDEA: Activity Bar IDE Layout

**ID:** 046
**Type:** IDEA
**Slug:** activity-bar-ide-layout
**Status:** APPROVED
**Chosen Option:** Option C (The Activity Bar IDE)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Layout uses `HStack` container, ideal for adding a 3rd column (Activity Bar).
- `src/components/explorer/FileExplorer.tsx`: Currently manages its own tabs. Will be refactored to be controlled by the Activity Bar.

✅ **Functions Verified:**
- `onProjectChange` @ `TokenViewer.tsx`: Remains the main anchor for loading tokens.

✅ **Dependencies Verified:**
- `react-icons/lu`: Provides all necessary icons (LuFiles, LuGlobe, LuSearch, LuSettings).

⚠️ **Assumptions Made:**
- Activity Bar will have a fixed width (48px - 56px).
- Switching Activity Bar items will update the Sidebar content without refreshing the main workspace content.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Upgrade the interface architecture to professional IDE standards by decoupling work contexts (Files, Primitives, Search) into a persistent left-hand **Activity Bar**. This optimizes space for the File Explorer sidebar and makes accessing critical sections like **Global > Alias** intuitive and instantaneous.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Users find it hard to locate Global folders because they are "hidden" inside a small tab within the Sidebar. Option B (Split-pane) might make the sidebar feel cramped.
- **Why this option?** Option C is the most scalable solution. It provides a dedicated "Home" for Global Primitives (via a Globe icon) and establishes a framework for future additions like Global Search or Version History.

## 3. Core Problem 🚩

- **Context Overload:** A single sidebar column is carrying too many data types (Projects vs Global).
- **Navigational Friction:** Multiple clicks are required to switch between referencing Primitives and executing Overrides.
- **Limited Scalability:** Current layout makes it difficult to add new specialized panels.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Activity Bar Component** | Must Have | 48px dark dock containing action icons |
| **Contextual Sidebar Switching** | Must Have | Sidebar content updates based on active Activity Bar item |
| **Global Primitives Icon** | Must Have | `LuGlobe` icon to open Alias/Base tree immediately |
| **3-Column Layout Refactor** | Must Have | Activity Bar | Sidebar | Main Content |
| **Active Indicator** | Should Have | Visual highlight (bar/color) for the active icon |
| **Panel Persistence** | Should Have | Remember which panel was last open via `localStorage` |

## 5. Technical Approach 🏗️

- **Layout Update:** Prepend `ActivityBar` to the main `HStack` in `TokenViewer.tsx`.
- **State Centralization:** Lift the `sidebarContext` (projects/global) from `FileExplorer` to `TokenViewer` to allow global control.
- **Component Decoupling:** Refactor `FileExplorer` to act as a generic tree container that renders different trees based on context.
- **Visual Style:** Use a high-contrast dark background (`gray.900`) for the Activity Bar to mimic professional code editors.

## 6. Success Criteria ✅

- [ ] Users see an Activity Bar on the far left with distinct icons.
- [ ] Clicking the Globe icon immediately displays the Alias/Base tree.
- [ ] Clicking the Folder icon immediately displays the Client Projects tree.
- [ ] Switching between icons does not reload the main token viewer content.

## 7. Estimated Timeline ⏳

- 2-3 Days (1 day for Layout/ActivityBar, 1 day for Sidebar refactor/sync).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/046-S1-IDEA-activity-bar-ide-layout.md` to design state management and component signatures.
