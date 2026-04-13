# 💡 IDEA: UI Polish & Component Stabilization

**ID:** 019
**Type:** IDEA
**Slug:** ui-polish-stabilization
**Status:** APPROVED
**Chosen Option:** Option B (Professional Refinement)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Snippets Installed:** `dialog` added to `src/components/ui`. `select` already exists.
- **✅ Component Mapping:** 
    - `SettingsDrawer` -> `SettingsModal` (using `DialogRoot`).
    - Native `select` -> Chakra `SelectRoot` + `createListCollection`.
- **✅ Event Bubbling Fix:** Will wrap `IdeMenuButton` in a container that stops propagation.

- **⚠️ Assumptions & Risks:**
    - **Risk:** Chakra v3 Select requires a collection object which is slightly more verbose than native select.
    - **Mitigation:** Create reusable collections for Project targets and IDE lists.

---

## 1. The Vision 👁️

Elevate the Design Token Manager from a functional prototype to a high-fidelity tool by polishing core UI interactions. We will stabilize the "Global Primitives" experience by resolving navigation bugs (event bubbling), transitioning to centered Modals for settings, and replacing native inputs with custom Chakra UI components for a more cohesive "Figma-like" aesthetic.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User identified specific UX friction points: Drawers are too secondary for environment configuration (prefer Modals), event conflicts in the Accordion, and "boring" native selects.
- **Why this approach?** Centers the configuration focus, fixes functional bugs, and improves visual consistency using advanced Chakra v3 components.

## 3. Core Problem 🚩

- **Conflicting Triggers:** Clicking the "Open in IDE" menu accidentally toggles the accordion item.
- **Visual Inconsistency:** Native HTML selects look out of place next to high-end Chakra components.
- **Context Displacement:** Drawers push content; Modals (Dialogs) provide a clearer "Configuration Mode" overlay.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Settings Modal** | **Must Have** | Transition Drawer to a size `lg` centered Dialog. |
| **Bubbling Protection**| **Must Have** | Isolate `IdeMenuButton` clicks from `AccordionItemTrigger`. |
| **Chakra Selects** | **Must Have** | Replace all native selects with custom styled Chakra components. |
| **Unified Collections**| **Must Have** | Implement `createListCollection` for all dropdown data. |

## 5. Technical Approach 🏗️

1.  **Modal Migration:**
    - Delete `SettingsDrawer.tsx`.
    - Create `SettingsModal.tsx` using `DialogRoot`, `DialogContent`, etc.
    - Set `size="lg"`.
2.  **Select Refactor:**
    - Update `TokenViewer.tsx`, `StudioView.tsx`, and `DocsPortal.tsx` to use the `Select` snippet components.
3.  **Event Isolation:**
    - In `CategoryAccordion.tsx`, ensure the container holding `IdeMenuButton` has an `onClick` handler that calls `e.stopPropagation()`.
4.  **Polish:** Ensure focus states and hover effects are consistent across the new components.

## 6. Success Criteria ✅

- [ ] Settings icon opens a large centered Modal.
- [ ] Clicking the IDE menu dropdown does NOT collapse/expand the accordion.
- [ ] All dropdowns use the custom Chakra UI component style.
- [ ] No regression in localStorage persistence for settings.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/019-S1-IDEA-ui-polish-stabilization.md` to create detailed specification.
