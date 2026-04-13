# 📋 SPEC: Fix Syntax Error in CategoryAccordion

**ID:** 040
**Type:** SPEC
**Slug:** fix-syntax-error-category-accordion
**Status:** DRAFT
**Reference:** `040-S1-IDEA-fix-syntax-error-category-accordion.md`

---

## 1. Overview 🎯

Fix the syntax error in `src/components/explorer/CategoryAccordion.tsx` caused by a missing closing `</Box>` tag. This error prevents the application from building.

## 2. User Stories 👤

- **As a Developer,** I need the code to compile so I can continue working.

## 3. Data Models & Schemas 🧱 (Lock 2)

N/A - Syntax fix only.

## 4. Technical Logic ⚙️

### 4.1 Missing Tag
- The `CategoryAccordionItem` component renders a `Box` that wraps an `AccordionItem`.
- The `replace` operation updated the opening `Box` tag but didn't touch the closing `AccordionItem` tag, leaving the `Box` unclosed.

### 4.2 Fix
- Insert `</Box>` immediately after `</AccordionItem>` inside the return statement of `CategoryAccordionItem`.

## 5. Acceptance Criteria ✅

- [ ] `</Box>` tag is present.
- [ ] `tsc --noEmit` passes with exit code 0.

## 6. Implementation Plan 🚀

1.  **Refactor `CategoryAccordion.tsx`:**
    - Locate the end of `CategoryAccordionItem`.
    - Insert `</Box>` after `</AccordionItem>`.
