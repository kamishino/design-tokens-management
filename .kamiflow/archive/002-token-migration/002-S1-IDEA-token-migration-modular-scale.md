# 💡 IDEA: Token Migration & Modular Scale Generator

**ID:** 002
**Type:** IDEA
**Slug:** token-migration-modular-scale
**Status:** APPROVED
**Chosen Option:** Option B (The Calculator)
**From Idea:** (User Prompt)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

### 🔍 ASSUMPTION VERIFICATION REPORT

**Phase 0.5 Status:** ✅ CLEAR TO PROCEED

- **✅ Files Verified:**
    - `Directory: temp/` (Source data exists and is rich: primitives, semantic, themes).
    - `Directory: tokens/` (Target directory structure exists from Task 001).
    - `package.json` (Exists).

- **✅ Tech Stack Confirmation:**
    - **Scripting:** Node.js for generation script.
    - **Data Format:** JSON (W3C format where possible, though temp files need checking).

- **⚠️ Assumptions & Risks:**
    - **Risk:** Source JSONs in `temp/` might not be in W3C format (`$value`, `$type`).
    - **Mitigation:** Will include a validation/migration step to convert format if needed.
    - **Assumption:** Modular scale logic follows standard formula: `base * (ratio ^ step)`.

---

## 1. The Vision 👁️

Transform the chaotic `temp/` folder into a structured, automated Design Token System. We will migrate the static tokens into our 3-tier hierarchy (`tokens/global`, `tokens/client`) and replace the hardcoded typography scale with a dynamic generator. This ensures that changing the scaling ratio (e.g., from Major Third to Golden Ratio) is a one-line config change, not a manual refactor of 20 values.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user has a wealth of raw token data but it's fragmented. The `generated` folder implies a desire for automation.
- **Why Option B?** Pre-generating JSON (Option B) is superior to runtime transforms (Option C) because it creates a debuggable artifact (`tokens/global/generated/scale.json`) that can be committed and inspected. It fits perfectly with the "JSON as SSOT" philosophy.

## 3. Core Problem 🚩

- **Fragmentation:** Tokens are split between `temp/` and `tokens/`, causing "Double Truth".
- **Manual Labor:** Updating modular scales manually is prone to math errors and inconsistency.
- **Missing Hierarchy:** The `temp` structure (primitives/semantic) needs to map cleanly to our `global/client/project` architecture.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Migrate Primitives** | **Must Have** | Move `temp/primitives` to `tokens/global/base`. |
| **Migrate Semantic** | **Must Have** | Move `temp/semantic` to `tokens/global/alias`. |
| **Migrate Themes** | **Must Have** | Move `temp/themes` to `tokens/client`. |
| **Scale Generator** | **Must Have** | Script to generate Modular Scale JSON (step -2 to 8). |
| **Automation Hook** | **Should Have** | Add generation step to `npm run build:tokens`. |
| **W3C Conversion** | **Should Have** | Auto-convert legacy format (`value`) to W3C (`$value`) during migration if needed. |

## 5. Technical Approach 🏗️

1.  **Analysis:** Check `temp` files format.
2.  **Generator Script:** Create `scripts/generate-scale.js` implementing `base * (ratio ^ step)`.
3.  **Migration:**
    - `primitives/*` -> `tokens/global/base/`
    - `semantic/*` -> `tokens/global/alias/`
    - `themes/*` -> `tokens/client/`
4.  **Integration:** Update `package.json` scripts to run generator before builder.
5.  **Clean Up:** Delete `temp/` after successful verification.

## 6. Success Criteria ✅

- [ ] `tokens/global/generated/typography-scale.json` exists and contains correct values (e.g., step 0 = 1rem, step 1 = 1.25rem).
- [ ] `src/assets/variables.css` contains all the migrated tokens.
- [ ] No duplicate or missing tokens from the original `temp` folder.

## 7. Estimated Timeline ⏳

1 Day

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/002-S1-IDEA-token-migration-modular-scale.md` to create detailed specification.
