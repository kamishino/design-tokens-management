# 📋 SPEC: High-Performance Outline Observer

**ID:** 072
**Type:** SPEC
**Slug:** outline-observer-navigation
**Status:** DRAFT

---

## 1. Goal 🎯

Implement a real-time synchronized navigation system using `IntersectionObserver` for the `ToCOutline` and fix sticky header behavior in the `TokenViewer`.

## 2. Lock 2: Data Model & Schema 🔒

### Hierarchical Outline Structure
The `ToCOutline` will transform the flat `categories` array into a grouped structure:

```typescript
interface GroupedOutline {
  semantic: FileCategory[];
  foundation: FileCategory[];
}
```

### Observer Configuration
- **Root Margin:** `"-100px 0px -70% 0px"` (Triggers when the header enters the top 100px of the viewport).
- **Threshold:** `[0, 1.0]`.

## 3. Interaction Architecture 🏗️

### A. Scroll Synchronization
1. `ToCOutline` initializes an `IntersectionObserver`.
2. It tracks elements with IDs: `section-semantic` and `section-foundation`.
3. When an entry is intersecting, the corresponding group title in the outline is highlighted.

### B. Sticky Header "Push" Effect
- **Constraint:** Headers must have the same `top` value (e.g., `top="60px"` if the main header is 60px).
- **Logic:** In CSS, when two elements have `position: sticky` and the same `top`, the later one in the DOM will naturally overlap the previous one. We must ensure `bg` is opaque (e.g., `bg="white"`) to prevent transparency issues.

### C. Pulsing Highlight
- **Trigger:** Clicking a file link in `ToCOutline`.
- **Implementation:** 
  - Add a temporary CSS class `is-pulsing` to the `MasterSection` container.
  - Keyframes: `0% { bg: transparent } 50% { bg: blue.50 } 100% { bg: transparent }`.

## 4. Component Refactor 🏗️

### `TokenViewer.tsx`
- Wrap `semantic` and `foundation` groups in named containers:
  - `<Box id="section-semantic">...</Box>`
  - `<Box id="section-foundation">...</Box>`
- Adjust `MasterSection` sticky offsets to align with the main header.

### `ToCOutline.tsx`
- **State:** `activeSection: 'semantic' | 'foundation' | null`.
- **Layout:**
  - **Group Title:** "Semantic"
    - Sub-links: List of semantic files.
  - **Group Title:** "Foundation"
    - Sub-links: List of foundation files.

## 5. Technical Strategy 🏗️

- **Stickiness:** Ensure the sidebar container has `alignSelf="flex-start"` and `position="sticky"` to follow the scroll without stretching.
- **Performance:** Use `useRef` for the observer to prevent recreation on every render.

---

**Lock 1 Applied:** Context anchored to the "Master Section push" behavior and IDE-style outline requirements.
**Lock 2 Applied:** Defined the grouped outline interface and intersection thresholds before refactoring.
