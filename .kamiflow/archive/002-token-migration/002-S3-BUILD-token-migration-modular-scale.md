# 🔨 BUILD PLAN: Token Migration & Modular Scale Generator

**ID:** 002
**Type:** BUILD
**Slug:** token-migration-modular-scale
**Parent:** 002-S2-SPEC-token-migration-modular-scale.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `temp/` contains: `primitives/`, `semantic/`, `themes/`, `generated/`.
    - `tokens/` exists from Task 001 but contains very little data.
- **Dependencies:** `glob` is required for file scanning (already installed in Task 001).
- **Risks:** The `temp/` files already have some `$type` and `$description` keys, but use `value` instead of `$value`. Conversion must be surgical to not break existing `$` keys.

## 1. Migration Phase 🚚

- [ ] **Task 1.1: Create Migration Script**
  - **File:** `scripts/migrate-tokens.js`
  - **Logic:**
    - Map `temp/primitives` -> `tokens/global/base`
    - Map `temp/semantic` -> `tokens/global/alias`
    - Map `temp/themes` -> `tokens/client`
    - Recursively rename `value` to `$value`.
  - **Verification:** Script runs without errors.

- [ ] **Task 1.2: Execute Migration**
  - **Action:** `node scripts/migrate-tokens.js`
  - **Verification:** `tokens/global/base/colors.json` exists and contains `$value`.

## 2. Generator Phase 🧠

- [ ] **Task 2.1: Create Modular Scale Script**
  - **File:** `scripts/generate-scale.js`
  - **Logic:**
    - Base: 16, Ratio: 1.25 (Major Third).
    - Steps: -2 to 8.
    - Output format: W3C JSON.
    - Key for negative steps: `"-1"`, `"-2"`.
  - **Verification:** `node scripts/generate-scale.js` creates `tokens/global/generated/typography-scale.json`.

- [ ] **Task 2.2: Add Unit Tests for Generator**
  - **File:** `src/utils/math.test.ts`
  - **Action:** Test the scale calculation formula.
  - **Verification:** `npm test` passes.

## 3. Integration Phase 🔗

- [ ] **Task 3.1: Update Package Scripts**
  - **File:** `package.json`
  - **Action:**
    - `"prebuild:tokens": "node scripts/generate-scale.js"`
    - `"build:tokens": "node scripts/build-tokens.js"`
  - **Verification:** `npm run build:tokens` runs both scripts.

- [ ] **Task 3.2: Update Build Config**
  - **File:** `scripts/build-tokens.js`
  - **Action:** Ensure the `hierarchy` array includes the new `tokens/global/generated` and `tokens/global/alias` paths.
  - **Verification:** `src/assets/variables.css` contains `--font-size-scale--1` (or similar formatted name).

## 4. Verification Phase ✅

- [ ] **Task 4.1: Final Build Check**
  - **Action:** Run full token build and verify CSS output.
  - **Verification:** Compare CSS values with `temp/generated/typography-scale.json`.
