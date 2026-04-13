# 🔨 BUILD: Design System Atlas (Style Auditor)

**ID:** 103
**Type:** BUILD
**Slug:** design-system-atlas
**Status:** DRAFT
**Parent SPEC:** [103-S2-SPEC-design-system-atlas.md](./103-S2-SPEC-design-system-atlas.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/studio/templates/StyleAtlas.tsx` (New)
    - `src/components/studio/StudioView.tsx` (Update)
- **Current State:**
    - `StudioView` defaults to `landing`.
    - No centralized "Kitchen Sink" exists.

## 2. Task List 📋

### Phase 1: The Atlas Template (`src/components/studio/templates/StyleAtlas.tsx`)
- [ ] **Task 1.1: Create basic structure.** 
    - Implement `StyleAtlas` component.
    - Add sticky sidebar ToC.
- [ ] **Task 1.2: Typography Section.**
    - Render Aa ladder (Step -1 to 7).
    - Render Headings (H1-H4) with body text paragraphs.
- [ ] **Task 1.3: Color Section.**
    - Render Semantic Swatches with hex values and contrast badges.
- [ ] **Task 1.4: Component Section.**
    - Render Button gallery (Variants x Colors).
    - Render Input gallery (States).
    - Render "The Card" (Shadow + Radius test).

### Phase 2: Studio Integration (`src/components/studio/StudioView.tsx`)
- [ ] **Task 2.1: Register Template.**
    - Add `{ label: "Design System Atlas", value: "atlas" }` to `templates` collection.
- [ ] **Task 2.2: Default State.**
    - Update `useState('landing')` to `useState('atlas')`.
- [ ] **Task 2.3: Rendering.**
    - Import and render `StyleAtlas` when `template === 'atlas'`.

### Phase 3: Validation
- [ ] **Task 3.1: Visual Verification.** Test all sections in browser.
- [ ] **Task 3.2: Regression.** Run `npm run lint`.

---

**Next:** Execution.
