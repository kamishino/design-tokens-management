# 🔨 BUILD PLAN: UI Polish & Component Stabilization

**ID:** 019
**Type:** BUILD
**Slug:** ui-polish-stabilization
**Parent:** 019-S2-SPEC-ui-polish-stabilization.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/explorer/SettingsDrawer.tsx`: To be replaced.
    - `src/components/explorer/IdeMenuButton.tsx`: Needs bubble fix.
    - `src/components/TokenViewer.tsx`: Needs select refactor.
    - `src/components/studio/StudioView.tsx`: Needs select refactor.
- **Dependencies:** All necessary snippets are installed.
- **Risks:** Event propagation in Chakra v3 can sometimes be tricky with `asChild`. I will use a wrapper div to ensure isolation.

## 1. Stabilization Phase (Bug Fixes) 🔧

- [ ] **Task 1.1: Fix Event Bubbling**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** Wrap the entire `HStack` in a `Box` with `onClick={(e) => e.stopPropagation()}`.
  - **Verification:** Clicking the code icon or the dropdown arrow does NOT toggle the accordion item.

- [ ] **Task 1.2: Refactor Settings UI**
  - **File:** Rename `src/components/explorer/SettingsDrawer.tsx` to `src/components/explorer/SettingsModal.tsx`.
  - **Action:** 
    - Replace Drawer with Dialog components.
    - Set `size="lg"` and `placement="center"`.
  - **Verification:** UI appears as a centered modal.

## 2. Component Enhancement Phase 🎨

- [ ] **Task 2.1: Refactor Explorer Selects**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Replace native project target select with Chakra UI `Select`.
  - **Verification:** Dropdown looks professional and correctly switches projects.

- [ ] **Task 2.2: Refactor Studio Selects**
  - **File:** `src/components/studio/StudioView.tsx`
  - **Action:** Replace template select with Chakra UI `Select`.
  - **Verification:** Studio toolbar is visually polished.

- [ ] **Task 2.3: Refactor Docs Selects**
  - **File:** `src/components/docs/DocsPortal.tsx`
  - **Action:** Replace project select with Chakra UI `Select`.
  - **Verification:** Consistent experience across all app views.

## 3. Final Polish ✅

- [ ] **Task 3.1: Cleanup**
  - **Action:** Remove any unused drawer imports and dọn dẹp code thừa.
  - **Verification:** TS compilation passes.

- [ ] **Task 3.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** No production build errors.
