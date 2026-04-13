# 🔨 BUILD PLAN: Universal IDE Bridge & Dev Settings

**ID:** 018
**Type:** BUILD
**Slug:** universal-ide-bridge
**Parent:** 018-S2-SPEC-universal-ide-bridge.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/utils/token-grouping.ts`: Currently handles link generation. I will move this logic to a hook/utility.
    - `src/components/explorer/CategoryAccordion.tsx`: Needs to replace the static link with the new `IdeMenuButton`.
- **Dependencies:** All Chakra snippets (`menu`, `drawer`) are installed.
- **Risks:** The VS Code deep link format is well-known, but Windsurf/Cursor might have slight variations (though usually identical). I will test with standard formats.

## 1. Environment & Config Phase 💾

- [ ] **Task 1.1: Automated Path Detection Script**
  - **File:** `scripts/init-env.js`
  - **Action:** Create script to write `VITE_PROJECT_ROOT` to `.env.local`.
  - **Verification:** Running `node scripts/init-env.js` creates the file with the correct path.

- [ ] **Task 1.2: Update package.json**
  - **Action:** Prepend `node scripts/init-env.js` to the `dev` and `build` scripts.
  - **Verification:** `npm run dev` triggers the path detection.

- [ ] **Task 1.3: Settings Hook**
  - **File:** `src/hooks/useAppSettings.ts`
  - **Logic:** Manage `AppSettings` state with `localStorage` sync.
  - **Verification:** Hook correctly reads from env var as fallback.

## 2. Shared Components Phase 🎨

- [ ] **Task 2.1: Implement IDE Menu Button**
  - **File:** `src/components/explorer/IdeMenuButton.tsx`
  - **Action:** 
    - Create a Menu component showing all 3 IDEs.
    - Default action triggers the preferred IDE.
  - **Verification:** Dropdown shows "Open in Windsurf", "Open in VS Code", "Open in Cursor".

- [ ] **Task 2.2: Implement Settings Drawer**
  - **File:** `src/components/explorer/SettingsDrawer.tsx`
  - **Action:** Form to edit `rootPath` and `preferredIde`.
  - **Verification:** Changes are saved to `localStorage`.

## 3. Integration Phase 🧩

- [ ] **Task 3.1: Update TokenViewer Header**
  - **File:** `src/components/TokenViewer.tsx`
  - **Action:** Add the Settings gear icon and trigger the Drawer.
  - **Verification:** Settings icon opens the drawer correctly.

- [ ] **Task 3.2: Refactor CategoryAccordion**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** Replace the static `Link` with the `IdeMenuButton`.
  - **Verification:** "Jump to Editor" now uses the preferred IDE.

## 4. Final Polish ✅

- [ ] **Task 4.1: Logic & Path Cleanup**
  - **Action:** Remove hardcoded `ROOT_PATH` from `token-grouping.ts`.
  - **Verification:** The app is now fully dynamic.

- [ ] **Task 4.2: Build & Verify**
  - **Action:** `npm run build`.
  - **Verification:** No TS errors.
