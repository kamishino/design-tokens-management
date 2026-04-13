# 💡 IDEA: High-Stability Overlay Hub & Total Standardization

**ID:** 028
**Type:** IDEA
**Slug:** high-stability-overlay-standardization
**Status:** APPROVED
**Chosen Option:** Option C (The Component Guardian)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `src/components/explorer/IdeMenuButton.tsx` (Target for frozen layout).
    - `src/components/playground/panels/FontExplorer.tsx` (Contains native inputs).
    - `src/components/studio/templates/Dashboard.tsx` (UI audit target).
    - `src/components/ui/menu.tsx` & `select.tsx` (Base snippets).

- **✅ Tech Stack Confirmation:**
    - **Frontend:** React + Chakra UI v3.
    - **Positioning:** Portals + CSS Fixed strategy.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Forcing `fixed !important` on all overlays might cause stacking context issues if not managed globally.
    - **Mitigation:** Create standardized `AppMenu` and `AppSelect` wrappers to centralize positioning logic.

---

## 1. The Vision 👁️

Achieve absolute interface stability and visual unity by implementing a **Frozen Overlay Architecture**. We will eliminate the "flickering shift" in the IDE menu by moving to a non-flexible, grid-based container and enforcing a strictly detached `fixed` positioning strategy. Furthermore, we will migrate all components to a set of standardized **App-level UI wrappers**, ensuring that every dropdown, menu, and input in the system shares the same high-fidelity behaviors and premium aesthetics.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified that `MenuContent` causes a jarring jitter when opening due to being trapped in local flex/overflow contexts. Standardizing positioning at the component level is safer than framework-wide overrides.
- **Why Option C?** It provides long-term maintenance benefits. By wrapping the base snippets into `AppMenu` and `AppSelect`, we "lock in" the desired professional behavior (Portalled + Fixed) so developers don't have to remember to add it every time.

## 3. Core Problem 🚩

- **Flickering Overlays:** Menus jumping during the initial positioning phase because they are rendered within the accordion flow before being portalled.
- **Visual Legacy:** Small fragments of native HTML elements remain in templates, breaking the "Pro App" illusion.
- **Maintenance Overload:** Repeatedly applying `positioning={{ strategy: "fixed" }}` across multiple files is error-prone.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Frozen IDE Cluster** | **Must Have** | Use CSS Grid with fixed widths for the IDE button cluster. |
| **AppMenu Wrapper** | **Must Have** | Project-specific Menu wrapper with `fixed` strategy by default. |
| **AppSelect Wrapper** | **Must Have** | Project-specific Select wrapper with consistent portal/fixed settings. |
| **Total Standard Audit**| **Must Have** | Replace all remaining `<input>` and `<select>` tags in all files. |
| **Shift-Free Trigger** | **Must Have** | Ensure the trigger button remains 100% static during all open/close states. |

## 5. Technical Approach 🏗️

1.  **Refactor `IdeMenuButton.tsx`:**
    - Use `display="grid"` with `gridTemplateColumns="28px 1px 24px"`.
    - Apply `css={{ position: "fixed !important" }}` to the `MenuContent` or use the new `AppMenu` wrapper.
2.  **Create Standard Wrappers:**
    - `src/components/ui/AppMenu.tsx`: Enforces `strategy: "fixed"`.
    - `src/components/ui/AppSelect.tsx`: Enforces `strategy: "fixed"`.
3.  **Component Migration:**
    - Update `TokenViewer.tsx`, `StudioView.tsx`, etc., to use the new `App` wrappers.
    - Replace raw `<Input>` tags in `FontExplorer.tsx`.
4.  **Final Sweep:** Run a global search for native tags and replace with Chakra components.

## 6. Success Criteria ✅

- [ ] Opening the IDE Menu results in zero horizontal or vertical movement of the icons.
- [ ] No "jitter" is visible when clicking any dropdown or menu.
- [ ] 100% of the UI uses Chakra UI v3 components.
- [ ] Codebase is cleaner with centralized overlay logic.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/028-S1-IDEA-high-stability-overlay-standardization.md` to create detailed specification.
