# 🔨 BUILD: High-Fidelity Studio Overhaul

**ID:** 058
**Type:** BUILD
**Slug:** studio-hifi-overhaul
**Status:** READY

---

## 1. Task List 📋

### Phase 1: Mock Data Expansion
- [ ] **Task 1.1:** Update `src/components/studio/templates/shared/mock-data.ts`.
  - **Action:** Add `PricingTier`, `Testimonial`, and `Review` interfaces.
  - **Action:** Update `generateStudioMockData` to use Faker for the new fields.
  - **Action:** Add a `statsHistory` array (random numbers) for charts.

### Phase 2: Landing Page Overhaul
- [ ] **Task 2.1:** Implement `Navbar` and `LogoCloud` sections.
- [ ] **Task 2.2:** Refactor `Features` into an interactive `Tabs` section.
- [ ] **Task 2.3:** Implement `Pricing` grid and `Testimonials` marquee.
- [ ] **Task 2.4:** Expand `Footer` with multi-column links.

### Phase 3: Dashboard Overhaul
- [ ] **Task 3.1:** Implement `MiniSparkline` component using Chakra primitives.
- [ ] **Task 3.2:** Refactor Stats cards to include the sparklines.
- [ ] **Task 3.3:** Implement `InteractiveTable` with search simulation.
- [ ] **Task 3.4:** Add `Sidebar` recent activity log.

### Phase 4: Product Detail Overhaul
- [ ] **Task 4.1:** Add `Breadcrumbs` and `LiveStock` indicator.
- [ ] **Task 4.2:** Implement `ProductTabs` (Description / Specs / Reviews).
- [ ] **Task 4.3:** Create `SizeGuideModal` and hook it to the Size selector.
- [ ] **Task 4.4:** Add `RelatedProducts` section.

### Phase 5: Validation
- [ ] **Task 5.1:** Verify Token Sync.
  - **Check:** Changing `radius` in the Floating Lab affects Pricing cards and Tabs.
- [ ] **Task 5.2:** Syntax & Build.
  - **Action:** Run `npm run build`.

---

## 2. Legacy Awareness (Lock 3) 🕵️

- **Conflict Check:** Templates are currently imported in `StudioView.tsx`. Changing their props (if needed) will require a quick sync in the parent.
- **Anchor Point:** `mock-data.ts` is the single source of truth for all demo content.
- **Style Dictionary:** Ensure the `var(--...)` naming matches the actual CSS output from Style Dictionary.

## 3. Atomic Exit Strategy 🚪

- **Lineage:** Archive `058-S1-IDEA-studio-hifi-overhaul.md`.
- **Docs:** Update `PROJECT_CONTEXT.md` Next Step.
- **Commit:** "feat(studio): transform templates into high-fidelity interactive stress tests"

---

**Lock 3 Applied:** Codebase searched for template usage. Component structures identified for expansion.
