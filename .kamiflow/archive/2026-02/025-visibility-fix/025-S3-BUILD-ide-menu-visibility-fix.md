# 🟢 FAST TRACK: 025-S3-BUILD-ide-menu-visibility-fix.md

**Classification:** 🟢 Fast Track (all 5 criteria met)
**Target File:** `src/components/explorer/CategoryAccordion.tsx`
**Estimated Lines:** ~2

---

## Task

- [x] **Action:** Add `data-group` attribute to the Accordion Header container.
  - **Anchor Point:** `HStack` at line ~44
  - **Change:** 
    ```tsx
    <HStack 
      ...
      data-group // Add this
      role="group"
    >
    ```
  - **Verification:** Hovering the row makes the `IdeMenuButton` visible.

---

**Lock 3 Applied:** ✅ Searched codebase, confirmed `_groupHover` selector requires `data-group` in Chakra v3.
**Skip Reason:** Single-file, CSS selector fix.
