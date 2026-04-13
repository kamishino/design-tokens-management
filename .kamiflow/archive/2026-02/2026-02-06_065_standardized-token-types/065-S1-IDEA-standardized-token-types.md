# 💡 IDEA: Standardized Token Types & Reference UI

**ID:** 065
**Type:** IDEA
**Slug:** standardized-token-types
**Status:** APPROVED
**Chosen Option:** Option B (The Token Architect)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/TokenEditModal.tsx`: Identified input field for Value and the existing `TOKEN_TYPES` array.
- `src/components/explorer/ReferencePicker.tsx`: Identified `TypeIcon` and filtering logic.

✅ **Functions Verified:**
- `handleValueChange`: Currently handles the `{` detection logic.

✅ **Dependencies Verified:**
- `@chakra-ui/react`: v3 `InputGroup` patterns for docking buttons into inputs.
- `react-icons/lu`: For `LuLink` and granular type icons.

⚠️ **Assumptions Made:**
- We will adopt a dual-standard approach where both W3C and Tokens Studio names are present in the dropdown, clearly categorized.
- The "Link" button will be visually integrated into the Value input field.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Bring professional-grade type safety and accessibility to the Token Editor. By standardizing our token types to match W3C and Tokens Studio (Figma) benchmarks and introducing a visual "Link" trigger next to the Value input, we create an intuitive management experience that scales with the complexity of multi-platform design systems.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You requested support for both W3C and Figma standard types in separated groups. You also specifically asked for a dedicated button to trigger the reference picker.
- **Why this option?** Option B provides the high-fidelity UI expected of a modern design tool. It reduces cognitive load by grouping granular types (like Radius vs spacing) and provides an explicit "Link" icon for users who prefer mouse interaction over keyboard shortcuts.

## 3. Core Problem 🚩

- **Vague Typing:** Using a generic "Dimension" type makes it hard to filter for specific design intent (e.g. searching for a Radius token).
- **Hidden Discovery:** Some users might not know about the `{` shortcut; an explicit "Link" button makes referencing discoverable.
- **Standard Mismatch:** Without explicit support for W3C/Studio naming, exported tokens might not be compatible with external build tools.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Grouped Type Dropdown** | Must Have | W3C vs. Tokens Studio vs. Custom. |
| **Granular Dimensions** | Must Have | Separate `radius`, `borderWidth`, `spacing`. |
| **Link Button UI** | Must Have | Docked `IconButton` inside the Value input. |
| **Expanded Icon Set** | Should Have | Specific icons for Radius, Weight, etc. |
| **Composite Type Stubs** | Should Have | Add `shadow`, `border` placeholders to types list. |

## 5. Technical Approach 🏗️

1. **Schema Update:** Update `src/components/explorer/TokenEditModal.tsx` with a new `TOKEN_TYPE_GROUPS` constant.
2. **UI Refactor:** Replace basic `Input` with an `InputGroup` + `InputAddon` or `IconButton`.
3. **Picker Integration:** Bind the new button to the `setIsPickerOpen(true)` state.
4. **Visual Mapping:** Update `ReferencePicker.tsx` to handle the expanded set of type icons (e.g., `LuCircleDot` for Radius).

## 6. Success Criteria ✅

- [ ] Type dropdown shows categorized groups (W3C, Studio, Dimensions, etc.).
- [ ] Clicking the "Link" icon in the Value field opens the Reference Picker.
- [ ] Selecting a granular type (e.g., `radius`) correctly filters the picker list.

## 7. Estimated Timeline ⏳

1 Day (UI Overhaul + Schema Sync).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/065-S1-IDEA-standardized-token-types.md` to create detailed specification.
