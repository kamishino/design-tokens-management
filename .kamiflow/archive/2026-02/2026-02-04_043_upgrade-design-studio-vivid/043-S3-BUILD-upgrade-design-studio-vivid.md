# 🔨 BUILD PLAN: Upgrade Design Studio Vivid Examples

**ID:** 043
**Type:** BUILD
**Slug:** upgrade-design-studio-vivid
**Parent:** 043-S2-SPEC-upgrade-design-studio-vivid.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/studio/StudioView.tsx`: Central control for template switching.
  - `src/components/studio/templates/LandingPage.tsx`: Basic Hero + Grid layout.
  - `src/components/studio/templates/Dashboard.tsx`: Basic admin layout.
- **Key Discovery:** Existing templates are self-contained with static local data. Transitioning to a "Data Injection" model is required where StudioView manages and passes down the Mock Data.
- **Side-Effect Risk:** **Medium** - Changing component signatures might cause render failures if not synced. Potential layout shifts with varying Faker-generated text lengths.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Ensuring the `generateStudioMockData` utility returns a consistent schema is critical to avoid runtime crashes in the visual templates.

---

## 🎯 RISK & STRATEGY

### Risk Score: 14/30 (MEDIUM)

- **Data Loss Risk:** 0 - No impact on actual design tokens.
- **Breaking Changes:** 6 - Updates template component APIs (adding props).
- **Blast Radius:** 8 - Affects the entire demonstration capability of the Design Studio.

### ⚡ Execution Strategy

- **Critical Path:** Faker Setup -> Mock Data Utility -> StudioView Data Refactor -> Existing Templates Update -> New ProductDetail Template.
- **Parallel Tracks:** Visual polishing (Glassmorphism/Gradients) can be done independently once the data injection is stable.

---

## 🔨 Implementation Task List

### Phase 1: Foundation & Data 🧱

- [ ] **Task 1.1: Install Faker Library**
  - **Goal:** Enable dynamic data generation.
  - **Action:** Run `npm install @faker-js/faker --save-dev`.
- [ ] **Task 1.2: Implement Mock Data Utility**
  - **Goal:** Centralize dynamic data logic.
  - **Files:** `src/components/studio/templates/shared/mock-data.ts` (New)
  - **TDD:** `src/components/studio/templates/shared/mock-data.test.ts`
  - **Action:** Create `generateStudioMockData()` returning the `StudioMockData` interface.

### Phase 2: Core Refactoring 🧠

- [ ] **Task 2.1: Upgrade StudioView Data Management**
  - **Goal:** Manage and pass down mock data.
  - **Files:** `src/components/studio/StudioView.tsx`
  - **Anchor:** `export const StudioView = ...`
  - **Action:** 
    - Initialize data state using `generateStudioMockData`.
    - Inject `data` prop into template rendering logic.
- [ ] **Task 2.2: Refactor LandingPage & Dashboard**
  - **Goal:** Use injected data instead of static arrays.
  - **Files:** `src/components/studio/templates/LandingPage.tsx`, `src/components/studio/templates/Dashboard.tsx`
  - **Action:** 
    - Update components to accept `data: StudioMockData`.
    - Replace hardcoded strings/metrics with values from `data.product` and `data.dashboard`.

### Phase 3: Visual Polish & New Template 🎨

- [ ] **Task 3.1: Implement Glassmorphism & Gradients**
  - **Goal:** High-fidelity visuals for LandingPage.
  - **Files:** `src/components/studio/templates/LandingPage.tsx`
  - **Action:** Apply `backdropFilter="blur(12px)"` to headers/cards and `linear-gradient` to the Hero section.
- [ ] **Task 3.2: Create E-commerce ProductDetail Template**
  - **Goal:** Showcase commerce-oriented design tokens.
  - **Files:** `src/components/studio/templates/ProductDetail.tsx` (New)
  - **Action:** Build UI with Gallery, Price (w/ Discount Badge), Color/Size variants, and details accordion.
- [ ] **Task 3.3: Register New Template**
  - **Goal:** Enable selection in UI.
  - **Files:** `src/components/studio/StudioView.tsx`
  - **Action:** Add "E-commerce Product" to the `templates` collection.

### Phase 4: Quality Gate & Validation ✨

- [ ] **Task 4.0: Execute Validation Loop** (MANDATORY)
  - **Protocol:** Follow `@.gemini/rules/flow-validation.md`
- [ ] **Task 4.1: Run Lint & Style Check**
- [ ] **Task 4.2: Module Size Validation** (< 300 lines)
- [ ] **Task 4.3: Git Commit**

---

## 💡 Skill Opportunities
- **Pattern:** Dynamic Mock Data Generation (Faker)
- **Suggested Skill:** `kamiflow-mock-generator`
- **Pattern:** Template Props Injection
- **Suggested Skill:** `kamiflow-ui-showroom`
