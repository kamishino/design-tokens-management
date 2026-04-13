# 💡 IDEA: Upgrade Design Studio Vivid Examples

**ID:** 043
**Type:** IDEA
**Slug:** upgrade-design-studio-vivid
**Status:** APPROVED
**Chosen Option:** Option B (The Pro Demo Studio)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/studio/templates/LandingPage.tsx` (Current simple layout)
- `src/components/studio/templates/Dashboard.tsx` (Current admin layout)
- `src/components/studio/StudioView.tsx` (Template switching logic)

✅ **Functions Verified:**
- `setTemplate` @ `StudioView.tsx`

⚠️ **Dependencies Verified:**
- `Chakra UI v3` (Installed)
- `@faker-js/faker` (NOT FOUND - Need to install)

⚠️ **Assumptions Made:**
- Existing templates use CSS variables (`var(--brandPrimary)`) which allows them to react instantly to token changes.
- Layouts are simple enough to be expanded without hitting the 300-line limit immediately (might need splitting if they grow).

🚫 **Hallucination Risks:** None detected.

Status: ⚠️ **PROCEED WITH CAUTION** (Requires dependency installation)

---

## 1. The Vision 👁️

Transform Design Studio from a static preview tool into a high-fidelity demonstration environment. By integrating dynamic mock data (Faker), professional visuals (Glassmorphism, Gradients), and a new E-commerce template, we enable stakeholders to visualize real-world brand transformations across diverse product categories.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** User feels current examples are too simple/dry. There is a need for "High-Fidelity" visuals to sell the design system. Interactivity and realistic data are key to making the demo persuasive for clients.
- **Why this option?** Option B provides the best balance of speed and "wow" factor. It introduces a new complex template (E-commerce) and solves the "empty feeling" of templates by using Faker for dynamic content, while keeping technical debt manageable.

## 3. Core Problem 🚩

- **Visual Boredom:** Current templates look like basic wireframes rather than finished products.
- **Data Stagnation:** Static text doesn't showcase how the design system handles varying content lengths or types.
- **Limited Scope:** Lack of a "Product-focused" example prevents demonstrating tokens for commerce-based systems.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Faker Integration** | Must Have | Install and integrate `@faker-js/faker` for dynamic titles/prices/names |
| **E-commerce Template** | Must Have | New file `ProductDetail.tsx` with image gallery, price, and CTA |
| **Visual Polish** | Must Have | Apply Glassmorphism (blur) and Hero Gradients to Landing Page |
| **Variant Selectors** | Must Have | Add Color/Size variants in E-commerce that use project tokens |
| **Micro-Animations** | Should Have | Add Chakra transitions for hover/state changes |
| **Product Mockup UI** | Should Have | High-fidelity cards with shadows and refined spacing |

## 5. Technical Approach 🏗️

- **Dependency Management:** Add `@faker-js/faker` as a dev dependency.
- **Template Architecture:** 
    - Keep templates in `src/components/studio/templates/`.
    - Create a shared `MockData` utility to centralize Faker logic.
- **Styling:** Utilize Chakra UI v3 advanced patterns (backdropFilter, linear-gradient) linked to `--brandPrimary` and other tokens.
- **Modularization:** If templates exceed 300 lines, extract sections (e.g., `ProductGallery`, `ProductInfo`) into a `shared/` folder.

## 6. Success Criteria ✅

- [ ] New "E-commerce Product" template is selectable in StudioView.
- [ ] Product names, descriptions, and dashboard metrics change on refresh (via Faker).
- [ ] Templates feature modern design elements (Glassmorphism, gradients).
- [ ] All interactive elements (buttons, inputs) feel responsive and use tokens.

## 7. Estimated Timeline ⏳

- 3-5 Days (1 day for setup/data, 2-3 days for high-fidelity UI).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/043-S1-IDEA-upgrade-design-studio-vivid.md` to create detailed specification.
