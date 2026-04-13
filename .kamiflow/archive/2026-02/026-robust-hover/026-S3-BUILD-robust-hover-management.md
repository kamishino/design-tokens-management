# 🟢 FAST TRACK: 026-S3-BUILD-robust-hover-management.md

**Classification:** 🟢 Fast Track (all 5 criteria met)
**Target File:** `src/components/explorer/CategoryAccordion.tsx`
**Estimated Lines:** ~40

---

## Task

- [ ] **Action:** Extract Accordion Item to a sub-component and implement React-based hover state.
  - **Anchor Point:** Inside `CategoryAccordion` component.
  - **Change:** 
    - Create `InternalAccordionItem` to handle `useState(false)` for hover.
    - Attach `onMouseEnter` and `onMouseLeave` to the `HStack`.
    - Replace `_groupHover` logic with state-driven `opacity` and `visibility`.
  - **Verification:** Hovering the row reliably reveals the `IdeMenuButton`.

---

**Lock 3 Applied:** ✅ Checked component structure, confirmed local state is the most reliable fallback for CSS selector issues.
**Skip Reason:** Single-file refactor, no API changes.
