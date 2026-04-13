# 🔨 BUILD PLAN: UI Stability & Hydration Fix

**ID:** 023
**Type:** BUILD
**Slug:** ui-stability-hydration-fix
**Parent:** 023-S2-SPEC-ui-stability-hydration-fix.md
**Status:** DRAFT
**Classification:** 🟡 STANDARD

---

## 0. LEGACY RECONNAISSANCE (Lock 3) 🕵️

- **Existing Files:**
    - `src/components/playground/panels/TypeScaleSelector.tsx`: Uses `item.value` as key.
    - `src/components/explorer/CategoryAccordion.tsx`: Places `IdeMenuButton` inside `AccordionItemTrigger`.
- **Dependencies:** No new dependencies.
- **Risks:** The `AccordionItemTrigger` has default styles (like padding and focus rings). Moving its children out might require manually applying those styles to the new container.

## 1. Type Scale Fix (Unique Keys) 🧪

- [ ] **Task 1.1: Update Scale Mapping**
  - **File:** `src/components/playground/panels/TypeScaleSelector.tsx`
  - **Action:** 
    - Change `key={item.value}` to `key={item.label}` in the `SelectItem` loop.
    - Ensure `value={[activeRatio.toString()]}` remains stable.
  - **Verification:** Console no longer shows "same key 1.618" error.

## 2. Accordion Restructure (Hydration Fix) 🔧

- [ ] **Task 2.1: De-nest Button in Header**
  - **File:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** 
    - Remove `IdeMenuButton` from inside `AccordionItemTrigger`.
    - Place `AccordionItemTrigger` and `IdeMenuButton` as siblings inside an `HStack`.
    - Use `flex={1}` on the trigger area.
    - Add `cursor="pointer"` to the outer `HStack`.
  - **Verification:** DOM inspector shows two separate buttons, not nested.

- [ ] **Task 2.2: Event & Style Polish**
  - **Action:** 
    - Add `_hover={{ bg: "gray.50" }}` to the outer header `HStack`.
    - Ensure `e.stopPropagation()` is still active on the menu wrapper.
  - **Verification:** Clicking the whitespace expands the accordion.

## 3. Final Verification ✅

- [ ] **Task 3.1: Console Audit**
  - **Action:** Run `npm run dev`, interact with all accordions and the type scale dropdown.
  - **Verification:** 0 Warnings.

- [ ] **Task 3.2: Production Build**
  - **Action:** `npm run build`.
  - **Verification:** 0 Build errors.
