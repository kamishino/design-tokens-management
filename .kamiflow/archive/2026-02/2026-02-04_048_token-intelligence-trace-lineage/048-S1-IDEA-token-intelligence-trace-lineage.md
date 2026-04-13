# 💡 IDEA: Token Intelligence Trace & Lineage

**ID:** 048
**Type:** IDEA
**Slug:** token-intelligence-trace-lineage
**Status:** APPROVED
**Chosen Option:** Option C (The Intelligence Trace)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/utils/lineage.ts`: Handles folder-level lineage, provides a good foundation.
- `src/utils/token-parser.ts`: Main JSON parser, currently ignores `{...}` references.
- `src/components/docs/TokenTable.tsx`: Main table UI for tokens.

✅ **Functions Verified:**
- `resolveLineage`: Confirmed logic for splitting `client/project`.
- `parseTokensToDocs`: Confirmed it needs logic to extract raw values.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Transform the Design Token Manager into an "Intelligence Graph". Instead of viewing tokens as isolated values, users will see the full genetic lineage of every token—from its primitive origin (Base) to its semantic consumers (Alias). This enables instantaneous Impact Analysis, allowing designers to change a base token with full confidence by seeing exactly which UI elements will be affected.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Current UI only shows final values, obscuring the "logic" of the design system. Users cannot navigate back to sources or see forward impacts.
- **Why this option?** Option C is the only choice that provides true deep resolution and reverse-lookup capabilities. It matches professional IDE standards and solves the "hidden dependency" pain point for large-scale token systems.

## 3. Core Problem 🚩

- **Data Opacity:** The relationship between `{color.blue.600}` and `bg.brand-section` is invisible in the UI.
- **Impact Risk:** Changing a primitive color feels like "guessing" because you can't see the downstream dependents.
- **Navigational Deadlocks:** Users have to manually search for source files when they see a reference.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Deep Reference Parser** | Must Have | Resolve `{...}` strings recursively |
| **Reverse Lookup Map** | Must Have | Map which Primitives are consumed by which Aliases |
| **Lineage UI (Popover)** | Must Have | Visual list of Upstream/Downstream tokens |
| **Click-to-Jump Nav** | Must Have | Instant file switching and scroll-to-row |
| **Circular Ref Guard** | Should Have | Prevent infinite loops in recursive parsing |

## 5. Technical Approach 🏗️

- **Parser Enhancement:** Add `rawValue` and `references: string[]` to `TokenDoc` interface.
- **Dependency Graph:** Build a singleton `DependencyGraph` utility that post-processes all loaded tokens to link parents and children.
- **UI Extension:** Update `TokenTable` to include a "Lineage" column with interactive badges.
- **Navigation Engine:** Use the existing `onProjectChange` and a new `highlightId` state to handle cross-file jumps.

## 6. Success Criteria ✅

- [ ] Clicking a file like `alias/colors.json` shows the reference string (e.g., `{color.blue.600}`) under the token name.
- [ ] Primitive tokens show a badge indicating the number of alias dependents.
- [ ] Clicking a reference string successfully jumps to the source file and highlights the row.

## 7. Estimated Timeline ⏳

- 3-4 Days.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/048-S1-IDEA-token-intelligence-trace-lineage.md` to define the Graph Data Model.
