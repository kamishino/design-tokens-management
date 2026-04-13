# 🏭 SPECIFICATION: Token Migration & Modular Scale Generator

**ID:** 002
**Type:** SPEC
**Slug:** token-migration-modular-scale
**Parent:** 002-S1-IDEA-token-migration-modular-scale.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Figma <--> JSON (SSOT) <--> Frontend Project.
- **Core Painkiller:** Manual management of fragmented token files and hardcoded typography scales.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want to **migrate existing tokens** from the `temp/` folder to the structured `tokens/` directory so that I can use the new 3-tier system.
  - _Acceptance:_ Files from `temp/primitives`, `temp/semantic`, and `temp/themes` are moved to `tokens/global/base`, `tokens/global/alias`, and `tokens/client`.
- **Story:** As a **Design Engineer**, I want a **Modular Scale script** so that I can **automatically generate font sizes** based on a base size and a ratio.
  - _Acceptance:_ Running the script generates `tokens/global/generated/typography-scale.json` with values from step -2 to 8.
- **Story:** As a **System Integrator**, I want the migration script to **auto-convert tokens to W3C format** so that all tokens follow the `$value` and `$type` standard.
  - _Acceptance:_ Any token with `value` is converted to `$value` in the target directory.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Generator Configuration Schema
export const ScaleConfigSchema = z.object({
  base: z.number().default(16),
  ratio: z.number().default(1.25), // Major Third
  unit: z.enum(['px', 'rem']).default('px'),
  precision: z.number().default(0), // Rounding
  steps: z.object({
    min: z.number().default(-2),
    max: z.number().default(8),
  }),
});

// 2. Output Token Format (W3C)
export interface GeneratedScaleToken {
  $value: string;
  $type: 'fontSize' | 'dimension';
  $description: string;
}

// 3. Migration Map
export const MigrationMap = {
  'temp/primitives': 'tokens/global/base',
  'temp/semantic': 'tokens/global/alias',
  'temp/themes': 'tokens/client',
};
```

## 3. API Signatures & Interfaces 🔌

- **Script:** `node scripts/generate-scale.js`
  - Reads: `tokens/global/base/scale.json` (or hardcoded defaults if missing).
  - Writes: `tokens/global/generated/typography-scale.json`.
- **Script:** `node scripts/migrate-temp.js`
  - Reads: `temp/**/*`.
  - Logic: Converts `value` -> `$value`.
  - Writes: `tokens/**/*`.

## 4. Business Logic & Workflows 🧠

1.  **Migration Workflow:**
    - Loop through `MigrationMap`.
    - Recursively read all `.json` files in source.
    - Deep-traverse the JSON object.
    - If a key `value` exists, rename it to `$value`.
    - Preserve other keys (`$type`, `$description`).
    - Write to the new mapped directory.

2.  **Modular Scale Logic:**
    - Formula: `round(base * (ratio ^ step))`.
    - Special handling for negative steps (e.g., `-1` becomes `minus-1` in JSON keys if preferred, or keep as string `" -1"`).
    - *Decision:* Use string keys `"0"`, `"1"`, `"-1"` etc., for consistency with Style Dictionary object notation.

3.  **Automation Hook:**
    - Update `package.json` scripts:
      - `"prebuild:tokens": "node scripts/generate-scale.js"`
      - `"build:tokens": "node scripts/build-tokens.js"`

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Scale Calculation:** Base 16, Ratio 1.25, Step 1 -> Result `20px`.
- **TC-2: Negative Step:** Base 16, Ratio 1.25, Step -1 -> Result `13px`.
- **TC-3: W3C Conversion:** Input `{"value": "#000"}` -> Output `{"$value": "#000"}`.
- **TC-4: Hierarchy Preservation:** Ensure nested objects in `temp` (like `color.neutral.50`) remain nested in `tokens`.

### Assertion Strategy
- **Unit Tests:** Vitest for the math logic in `generate-scale.js`.
- **File System Verification:** Check if files exist in the new locations with the correct content.

## 5. UI/UX Specifications 🎨

- **No specific UI changes for this task.**
- The `TokenViewer` from Task 001 should automatically pick up the new tokens if it scans the directories or the built CSS.

## 6. Integration Points 🔗

- **Style Dictionary:** Will consume the newly migrated and generated files.
- **Vite:** The React app will visualize the resulting tokens.

## 7. Non-Goals & Constraints ⛔

- **No cleanup of `temp/` yet:** Keep for safety until user confirms success.
- **No support for Grid generation in this task:** (Deferred to future Task 003).

## 8. Open Questions ❓

- **Key Naming for negative steps:** Should we use `"-1"` or `"minus-1"`?
    - *Decision:* Use `"-1"` as the key to make it easier for consumers to map numerically.
