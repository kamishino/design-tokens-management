# 💡 IDEA: Token Table Optimization (Data Grid)

**ID:** 056
**Type:** IDEA
**Slug:** token-table-optimization
**Status:** APPROVED
**Chosen Option:** Option B (Interactive Token Studio)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/docs/TokenTable.tsx`: Current implementation using Chakra v3 `Table`.
- `src/utils/token-parser.ts`: `TokenDoc` interface (Identity, Value, Lineage fields).

✅ **Functions Verified:**
- `TokenTable`: Component structure and prop types confirmed.

✅ **Dependencies Verified:**
- `@chakra-ui/react`: v3 components for Table, Badge, and HStack.
- `react-icons/lu`: Icons for copy, check, and arrows.

⚠️ **Assumptions Made:**
- Multi-column sorting will be handled via local React state within the `TokenTable` component.
- "Identity" column will merge Swatch and Token Name for better horizontal density.

🚫 **Hallucination Risks:**
- None detected.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the `TokenTable` into a professional, high-density **Data Grid** that prioritizes the most critical data: Identity, Value, and Lineage. The new layout will optimize horizontal space by merging related fields and introduce interactive sorting to make exploring large token sets (like Global Primitives) effortless.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You identified that information density and cramped column widths were the primary pain points. You prioritized "Swatch, Name, Reference, and Lineage" as the key focal points.
- **Why this option?** Option B provides the best balance between a technical "Pro-tool" feel (Data Grid) and functional utility (Interactive sorting) without the complexity of a virtualized enterprise ledger.

## 3. Core Problem 🚩

- **Cramped Layout:** Swatch and Name taking up two separate columns wastes space.
- **Fixed Order:** Users cannot sort tokens alphabetically or by file, making it hard to find specific entries in large lists.
- **Reference Obscurity:** Connection between a token and its reference (Lineage) is tucked away in the back, despite being high-value info.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Identity Merger** | Must Have | Combine Swatch + Token Name in Column 1. |
| **Interactive Sort** | Must Have | Clickable headers for Name, Type, and Source File. |
| **Lineage Prominence**| Must Have | Move Lineage chips next to the Value for immediate context. |
| **Grid Alignment** | Must Have | Enforce strict, percentage-based column widths. |
| **Usage Toggle** | Should Have | Keep Copy buttons (CSS/JS) grouped in a compact final column. |

## 5. Technical Approach 🏗️

1. **State Management:** Implement `sortConfig` state (key/direction) in `TokenTable`.
2. **Column Refactor:** Update the `<Table.Header>` and `<Table.Body>` to a 4-5 column layout:
   - `Identity` (Swatch + Name)
   - `Value & Reference` (Terminal value + Raw {ref})
   - `Lineage` (Upstream/Aliases chips)
   - `Source` (File Badge)
   - `Actions` (Copy buttons)
3. **Sorting Logic:** Use `useMemo` to return sorted tokens based on user interaction.
4. **Visual Polish:** Use `tableLayout="fixed"` and `whiteSpace="nowrap"` with `lineClamp` to ensure the grid never breaks layout.

## 6. Success Criteria ✅

- [ ] Column widths remain stable and predictable regardless of content length.
- [ ] Users can sort the table by Token Name (A-Z/Z-A).
- [ ] Lineage information is visible without excessive horizontal scrolling.

## 7. Estimated Timeline ⏳

1 Day (Focused UI Refactoring).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/056-S1-IDEA-token-table-optimization.md` to create detailed specification.
