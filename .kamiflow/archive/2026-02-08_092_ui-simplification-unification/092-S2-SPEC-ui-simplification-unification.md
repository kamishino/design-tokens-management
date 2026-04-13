# 📋 SPEC: UI Simplification & Unified Tuning Controls

**ID:** 092
**Type:** SPEC
**Slug:** ui-simplification-unification
**Status:** DRAFT
**Parent IDEA:** [092-S1-IDEA-ui-simplification-unification.md](./092-S1-IDEA-ui-simplification-unification.md)

---

## 1. Objective 🎯
Simplify the user interface by removing redundant buttons from headers and consolidating tuning actions into the Floating Lab.

## 2. User Stories 👤
- **As a User**, I want a cleaner Explorer view so I can focus on my file structure.
- **As a Designer**, I want all my tuning controls (Reset, Apply) in the same place (the Lab) so I don't have to move my mouse across the screen.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Updated Props Contract
- **FloatingLabProps**:
    - `onReset`: `() => void`
    - `hasOverrides`: `boolean`

## 4. Acceptance Criteria ✅
- [ ] No "LuFlaskConical" (Flask) icon in the Explorer Header.
- [ ] No "Reset" button in the Explorer Header.
- [ ] No "View Documentation" button in the Studio Header.
- [ ] "Reset" button added to `FloatingLab` (Group 5).
- [ ] Reset button in Lab uses `colorScheme="red"` and is disabled if `!hasOverrides`.

## 5. Implementation Strategy 🏗️
- **Phase 1: TokenViewer**: Delete the Lab toggle and Header reset. Remove related imports if unused.
- **Phase 2: StudioView**: Delete the documentation button from the toolbar.
- **Phase 3: FloatingLab**: Update interface and inject the Reset button.
- **Phase 4: App.tsx**: Link the state and handler to the unified Lab instance.

## 6. Edge Cases 🚩
- **Empty State**: The "Reset" button should still be visible in the "Studio Home" (Empty State) of the Lab? No, only in the "Active Tuning" state.

---

**Next:** Generate S3-BUILD.
