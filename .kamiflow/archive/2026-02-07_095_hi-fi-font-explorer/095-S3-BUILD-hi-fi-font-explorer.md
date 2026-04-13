# 🔨 BUILD: High-Contrast Typography Gallery

**ID:** 095
**Type:** BUILD
**Slug:** hi-fi-font-explorer
**Status:** DRAFT
**Parent SPEC:** [095-S2-SPEC-hi-fi-font-explorer.md](./095-S2-SPEC-hi-fi-font-explorer.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/panels/FontExplorer.tsx`
    - `src/components/playground/FloatingLab.tsx`
- **Current State:**
    - `FloatingLab` has a static `<Button>Font</Button>`.
    - `FontCard` renders `font.family` in `gray.300` and `9px`.

## 2. Task List 📋

### Phase 1: Dynamic Label (`src/components/playground/FloatingLab.tsx`)
- [ ] **Task 1.1: Extract Active Name.** Add logic to split the first family name from `overrides['--fontFamilyBase']`.
- [ ] **Task 1.2: Update Trigger.** Replace "Font" button text with the active name + icon.

### Phase 2: Card Hierarchy (`src/components/playground/panels/FontExplorer.tsx`)
- [ ] **Task 2.1: Redesign `FontCard`.**
    - Move `font.family` to the primary text slot.
    - Set font-size to `md` (16px) or `lg`.
    - Set font-weight to `bold`.
    - Apply `fontFamily: font.family`.
- [ ] **Task 2.2: Add Selection Indicator.** 
    - Use `LuCheckCircle` or `LuCheck` in the corner.
- [ ] **Task 2.3: Demote Preview.**
    - Make `previewText` smaller (`xs` or `2xs`) and lighter color.

### Phase 3: Validation
- [ ] **Task 3.1: Visual Verification.** Test in Studio.
- [ ] **Task 3.2: Regression Tests.** Run `npm test`.

---

**Next:** Full Implementation (Auto-execution enabled).
