# 📋 SPEC: High-Fidelity Studio Overhaul

**ID:** 058
**Type:** SPEC
**Slug:** studio-hifi-overhaul
**Status:** DRAFT

---

## 1. Goal 🎯

Deepen the Studio preview experience by expanding the existing templates into full-length pages with realistic information density and interactive design patterns.

## 2. Lock 2: Schema & Data Model 🔒

### `StudioMockData` Expansion (`src/components/studio/templates/shared/mock-data.ts`)

We will add new interfaces to support the expanded sections:

```typescript
export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular: boolean;
}

export interface Testimonial {
  user: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

// Updated StudioMockData
export interface StudioMockData {
  // ... existing
  pricing: PricingTier[];
  testimonials: Testimonial[];
  reviews: Review[];
  statsHistory: number[]; // For sparklines
}
```

## 3. Visual Architecture 🏗️

### Landing Page Expansion
- **Sticky Navbar:** Logo, Links, CTA.
- **Logo Cloud:** "Trusted by" section with blurred grayscale brand icons.
- **Interactive Feature Tabs:** Switch between "Performance," "Scale," and "Security" views.
- **Pricing Grid:** 3 cards using `radius`, `shadow`, and `brandPrimary`.
- **Newsletter:** Single-input section with high-contrast button.

### Dashboard Expansion
- **Activity Sidebar:** Docked list of "Recent Token Changes."
- **Mini-Sparklines:** Visual trends inside stats cards (using Chakra Box `h` values).
- **Interactive Data Table:** Functional search/filter simulation.
- **Tabbed Overview:** Switch between "Revenue," "Usage," and "Infrastructure" metrics.

### Product Detail Expansion
- **Breadcrumbs:** `Shop > Category > Product`.
- **Feature Tabs:** Description | Specs | Reviews (with user count).
- **Size Guide Modal:** Standard modal triggered by size selection.
- **Related Products:** 4-column grid at bottom.

## 4. Technical Strategy 🏗️

- **Sectionalization:** Create internal sub-components within each template file to keep the code readable (e.g., `const Hero = () => ...`).
- **Token Injection:** Use `var(--...)` for every border-radius, font-size, and spacing value to ensure the Studio reflects live token changes.
- **Chart Simulation:** Use Flex containers with variable heights for bar charts and SVGs for simple line charts to keep performance 60fps without extra libraries.

---

**Lock 1 Applied:** Context anchored to existing Studio templates and Chakra v3 patterns.
**Lock 2 Applied:** Data models defined before UI implementation.
