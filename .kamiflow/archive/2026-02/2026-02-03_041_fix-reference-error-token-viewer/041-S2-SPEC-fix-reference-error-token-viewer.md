# 📋 SPEC: Fix ReferenceError in TokenViewer

**ID:** 041
**Type:** SPEC
**Slug:** fix-reference-error-token-viewer
**Status:** DRAFT
**Reference:** `041-S1-IDEA-fix-reference-error-token-viewer.md`

---

## 1. Overview 🎯

Fix the `ReferenceError: value is not defined` in `src/components/TokenViewer.tsx`. The component uses `openItems` and `setOpenItems` to manage the accordion state, but the props passed to `CategoryAccordion` were incorrectly named `value` and `setValue`.

## 2. User Stories 👤

- **As a Developer,** I need the application to load without crashing so I can use the explorer.

## 3. Data Models & Schemas 🧱 (Lock 2)

N/A - Prop mapping fix.

## 4. Technical Logic ⚙️

### 4.1 Prop Mapping
The `CategoryAccordion` component expects:
- `value`: `string[]`
- `onValueChange`: `(val: string[]) => void`

In `TokenViewer.tsx`, these correspond to:
- `openItems` (state)
- `setOpenItems` (setter)

### 4.2 Fix
Update the JSX in `TokenViewer.tsx` to use the correct variable names.

## 5. Acceptance Criteria ✅

- [ ] `value={openItems}` is passed to `CategoryAccordion`.
- [ ] `onValueChange={setOpenItems}` is passed to `CategoryAccordion`.
- [ ] No `ReferenceError` in console.

## 6. Implementation Plan 🚀

1.  **Refactor `TokenViewer.tsx`:**
    - Change `<CategoryAccordion value={value} onValueChange={setValue} ... />`
    - To `<CategoryAccordion value={openItems} onValueChange={setOpenItems} ... />`
