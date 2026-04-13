# 🏭 SPECIFICATION: UI Kitchen Sink (The Pattern Studio)

**ID:** 009
**Type:** SPEC
**Slug:** ui-kitchen-sink-pattern-studio
**Parent:** 009-S1-IDEA-ui-kitchen-sink-pattern-studio.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Engine with an interactive "Design Lab" for real-time validation.
- **Core Painkiller:** Designers need to verify tokens on high-fidelity, complex UI layouts (not just swatches) to ensure the design system is robust and accessible in real-world scenarios.

## 1. User Stories 👤

- **Story:** As a **Designer**, I want to **switch to a "Studio" view** so that I can see the tokens applied to a full landing page or dashboard without management UI clutter.
  - _Acceptance:_ A "View Mode" toggle allows switching between the "Explorer" (current tabs) and the "Studio" (full-page preview).
- **Story:** As a **UI/UX Designer**, I want to **select from different "Best Practice" templates** (Landing Page, Admin, Blog) so that I can test the tokens across various UI density levels.
  - _Acceptance:_ A template dropdown in the Studio view swaps the rendered content instantly.
- **Story:** As a **Developer**, I want to **see components in all their interactive states (Hover, Focus, Disabled)** so that I can verify the semantic token mappings.
  - _Acceptance:_ The templates include sections with buttons and inputs displayed in all relevant states simultaneously.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. View Mode Type
export type ViewMode = 'explorer' | 'studio';

// 2. Template Metadata
export interface UITemplate {
  id: string; // e.g., "saas-landing"
  name: string; // e.g., "SaaS Landing Page"
  category: 'marketing' | 'application' | 'content';
  previewImage?: string;
}

// 3. Kitchen Sink Registry
export const TEMPLATES: UITemplate[] = [
  { id: 'landing', name: 'SaaS Landing Page', category: 'marketing' },
  { id: 'dashboard', name: 'Admin Dashboard', category: 'application' },
  { id: 'blog', name: 'Blog Post', category: 'content' }
];
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `StudioView(props: { activeTemplate: string, onTemplateChange: (id: string) => void })`
- **Component:** `LandingTemplate(props: { overrides: any })`
- **Component:** `DashboardTemplate(props: { overrides: any })`
- **Component:** `StateGallery` (A utility component showing buttons/inputs in all states).

## 4. Business Logic & Workflows 🧠

1.  **View Management Logic:**
    - Root `App` component holds `currentView` state.
    - If `explorer`, render `TokenViewer` (with its internal tabs).
    - If `studio`, render `KitchenSinkContainer`.

2.  **Template Rendering Workflow:**
    - `KitchenSinkContainer` reads the `selectedTemplate` ID.
    - Uses a dynamic switch to render the corresponding component: `landing` -> `<LandingTemplate />`.
    - All sub-components within templates MUST use CSS variables exclusively (e.g., `backgroundColor="var(--brandPrimary)"`).

3.  **Real-time Synchronization:**
    - The `FloatingLab` bar remains visible in both views.
    - Changes made in `FloatingLab` update the `useTokenPlayground` state.
    - The `KitchenSinkContainer` consumes this state to ensure visual consistency during view transitions.

4.  **Sticky Control Bar (Studio Mode):**
    - A minimal top bar in Studio mode contains:
        - View Mode toggle (Back to Explorer).
        - Template Selector dropdown.
        - "Apply Changes" trigger (synced with FloatingLab logic).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: View Toggle:** Clicking "Enter Studio" -> `App` renders `KitchenSinkContainer` and hides `TokenViewer`.
- **TC-2: Template Switch:** Selecting "Dashboard" in dropdown -> UI renders the dashboard sections.
- **TC-3: Token Reactivity:** Changing color in Floating Lab -> Hero button background in Studio view updates instantly.

### Assertion Strategy
- **Integration Test:** Verify that the `KitchenSinkContainer` correctly passes the playground state to child templates.
- **Smoke Test:** Manual verification of responsive behavior for each template.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Immersive, clean, and focus-oriented.
- **Studio Layout:**
    - Top Nav: Left (Template Name), Right (View Toggles).
    - Main Content: Full-width, scrollable container for the template.
    - Bottom: Floating Lab bar (Task 008).
- **Templates Design:**
    - **Landing:** Hero with large typography, Feature grid with icons, Pricing cards.
    - **Dashboard:** Sidebar nav, Header with profile, Stats grid, Data table.

## 6. Integration Points 🔗

- **useTokenPlayground:** SSOT for real-time overrides.
- **FloatingLab:** Primary controller for designers.
- **Chakra UI v3:** Foundation for building high-fidelity components.

## 7. Non-Goals & Constraints ⛔

- **No Custom Templates:** Users cannot create their own templates in this task.
- **Static Data:** Templates use dummy content (Lorem Ipsum).
- **Responsive but Desktop-First:** Prioritize desktop view for the studio lab experience.

## 8. Open Questions ❓

- Should we allow "Screenshot" capture of the studio view?
    - *Decision:* Deferred to Task 010 (Documentation & Export).
