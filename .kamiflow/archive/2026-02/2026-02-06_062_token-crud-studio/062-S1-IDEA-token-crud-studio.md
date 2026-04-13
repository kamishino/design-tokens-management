# 💡 IDEA: Figma-Inspired Token CRUD Studio

**ID:** 062
**Type:** IDEA
**Slug:** token-crud-studio
**Status:** APPROVED
**Chosen Option:** Option B (The Token Architect)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Header and category grouping logic.
- `src/components/docs/TokenTable.tsx`: Grid implementation for token data.
- `scripts/vite-plugin-sync-tokens.ts`: Existing persistence layer (needs expansion).
- `src/utils/token-parser.ts`: `TokenDoc` schema definition.

✅ **Functions Verified:**
- `parseTokensToDocs`: Processes raw JSON into UI docs.
- `syncTokensPlugin`: Handles `/api/save-token` (currently client-only).

✅ **Dependencies Verified:**
- `@chakra-ui/react`: v3 components for Tabs, Modals, and Select.
- `react-icons/lu`: For Plus, Edit, and Trash icons.

⚠️ **Assumptions Made:**
- We will refactor the Vite sync plugin to support writing to **Global** paths, not just client overrides.
- The "Edit Mode" state will be persisted in session memory to maintain focus during navigation.

🚫 **Hallucination Risks:** None. Persistence infrastructure is already 50% built.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the TokenViewer from a static documentation tool into a fully functional **Management Studio** inspired by Figma Tokens Studio. By introducing a dedicated "Edit Mode," users can create, modify, and delete tokens directly in the UI. A high-fidelity Modal Editor will enforce token types and support intelligent reference linking, while a refined backend sync ensures all changes are reflected instantly in the physical JSON files.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You requested a clear separation between "View" and "Edit" modes. You emphasized that "Create/Edit" actions should save directly to the **Global** JSON files and requested a **Modal Popup** flow with strict **Type Dropdowns**.
- **Why this option?** Option B (Balanced) provides the "Pro-tool" feel of Figma while remaining technically feasible within our Vite/Next.js architecture. It moves beyond simple JSON editing into structured token management.

## 3. Core Problem 🚩

- **Read-Only Bottleneck:** Users must switch to an IDE to add or rename tokens, breaking the design workflow.
- **Naming Errors:** Without strict types and paths, manual JSON editing often leads to typos or schema violations.
- **Reference Friction:** Manually typing `{color.blue.500}` is error-prone; users need a visual way to link tokens.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Mode Switcher** | Must Have | Segmented toggle in Header (View vs. Edit). |
| **Category Actions** | Must Have | "Add Token" button in category headers when Edit is ON. |
| **Token Editor Modal**| Must Have | Inputs for Name, Value, Type (Dropdown), and Description. |
| **Global File Sync** | Must Have | Update Vite plugin to write to `/tokens/global/...`. |
| **Inline Actions** | Must Have | Replace Copy buttons with Edit/Delete in Edit Mode. |
| **Ref Autocomplete** | Should Have | Type `{` to suggest existing tokens. |

## 5. Technical Approach 🏗️

1.  **State Management:** Introduce `editMode` boolean in `TokenViewer.tsx`.
2.  **Plugin Refactor:** Update `vite-plugin-sync-tokens.ts` to accept an `absolutePath` parameter for universal file writing.
3.  **Modal Implementation:** Create `src/components/explorer/TokenEditModal.tsx` using Chakra v3 `Dialog` patterns.
4.  **UI Logic:**
    *   Conditional rendering in `TokenTable.tsx`: If `editMode`, hide copy utilities and show management icons.
    *   Pass `onEdit` and `onCreate` handlers through the view hierarchy.
5.  **Data Persistence:** Execute `POST /api/save-token` with the updated JSON fragment and target path.

## 6. Success Criteria ✅

- [ ] Users can toggle "Edit Mode" and see management UI appear.
- [ ] Creating a token in the UI successfully adds it to the physical `.json` file on disk.
- [ ] Deleting a token in the UI removes it from the file and the Data Grid immediately.

## 7. Estimated Timeline ⏳

2 Days (Refactoring sync + UI Modal).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/062-S1-IDEA-token-crud-studio.md` to create detailed specification.
