# 🔨 BUILD PLAN: The Realtime Token Lab (Sync Studio)

**ID:** 006
**Type:** BUILD
**Slug:** realtime-token-lab-sync-studio
**Parent:** 006-S2-SPEC-realtime-token-lab-sync-studio.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `vite.config.ts` (Need to inject middleware).
    - `src/hooks/useTokenPlayground.ts` (Core override logic).
- **Dependencies:** Need `culori` for color math.
- **Monorepo Awareness:** Although currently in a single folder, the backend logic must assume paths are relative to a "Monorepo Root" to support future scaling into `apps/dashboard` and `packages/tokens`.
- **Risks:** Writing to files from Vite requires careful path resolution to avoid writing outside the project or in unintended locations during development.

## 1. Backend & Bridge Phase (Monorepo Ready) ⚙️

- [ ] **Task 1.1: Install culori**
  - **Action:** `npm install culori`
  - **Verification:** `npm list culori`

- [ ] **Task 1.2: Implement Vite Bridge Plugin**
  - **File:** `scripts/vite-plugin-sync-tokens.ts` (Create as a separate module for monorepo reusability).
  - **Logic:**
    - Detect `MONOREPO_ROOT` (default to `.`).
    - Expose `POST /api/save-token`.
    - Handle JSON body parsing.
    - Path resolution: Join root + `tokens/clients/` + clientId + `...`.
  - **Verification:** `curl -X POST ...` updates a dummy file.

- [ ] **Task 1.3: Integrate Plugin to vite.config.ts**
  - **File:** `vite.config.ts`
  - **Action:** Import and add the sync plugin.
  - **Verification:** Vite starts without error.

## 2. Color Space & Accessibility Logic (TDD) 🧠

- [ ] **Task 2.1: Implement Color Utils**
  - **File:** `src/utils/colors.ts`
  - **Action:** Functions for Okhsl <-> HEX conversion and APCA/WCAG calculations using `culori`.
  - **Verification:** Unit tests pass.

- [ ] **Task 2.2: Add Tests for Color/Contrast**
  - **File:** `src/utils/colors.test.ts`
  - **Verification:** `npm test` passes.

## 3. UI Phase (Floating Lab) 🎨

- [ ] **Task 3.1: Floating Lab Bar Component**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Logic:**
    - Fixed position bar.
    - Primary/Secondary/BG/Text color pickers.
    - Contrast badges.
  - **Verification:** Bar is visible and interacts with `useTokenPlayground`.

- [ ] **Task 3.2: Dynamic Font Loader**
  - **File:** `src/hooks/useGoogleFont.ts`
  - **Logic:** Inject `<link>` tag for selected font family.
  - **Verification:** Text family updates on screen.

## 4. Sync Phase (The "Apply" Logic) 🔄

- [ ] **Task 4.1: Implementation of "Apply to Project"**
  - **File:** `src/components/playground/FloatingLab.tsx`
  - **Action:** Trigger fetch call to `/api/save-token` with the current playground state.
  - **Verification:** Clicking button saves changes to local JSON.

- [ ] **Task 4.2: Token Builder Re-trigger**
  - **Action:** After saving, optionally re-run `npm run build:tokens` (could be automated by the Vite bridge).
  - **Verification:** Manifest and CSS variables reflect the new permanent values.

## 5. Verification Phase ✅

- [ ] **Task 5.1: End-to-End Test**
  - **Action:** Change Primary color to a new Okhsl value -> Check contrast -> Click Apply -> Refresh App -> Verify color persists.
