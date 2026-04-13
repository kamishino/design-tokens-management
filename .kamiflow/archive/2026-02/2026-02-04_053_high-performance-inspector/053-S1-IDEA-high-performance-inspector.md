# 💡 IDEA: High-Performance Inspector

**ID:** 053
**Type:** IDEA
**Slug:** high-performance-inspector
**Status:** APPROVED
**Chosen Option:** Option B (The High-Performance Inspector)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Contains partitioning logic for Semantic/Foundation.
- `src/components/docs/TokenTable.tsx`: Currently implements per-row tooltips (Lag source).
- `src/utils/token-graph.ts`: Contains navigation and resolution logic.

✅ **Functions Verified:**
- `findSourceFileForToken`: Confirmed it correctly maps IDs to physical paths.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Transform the Token Viewer into a industrial-grade inspector. We will eliminate global lag by implementing a **Tooltip Singleton** pattern and resolve data leakage by enforcing a **Strict Focus Mode**. The navigation will be upgraded to a "Dual-Expand Jump" model, allowing users to view aliases and their base origins side-by-side without losing their place.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** 
    1. Lag is caused by hundreds of active Portals being managed simultaneously. 
    2. Data leakage occurs because the UI always attempts to render both master groups even when a specific file is selected. 
    3. Jump logic was too disruptive by forcing a context switch instead of an auxiliary view.
- **Why this option?** Option B provides the most efficient architecture. A Singleton Tooltip is the gold standard for high-performance data grids. The dual-expand jump logic preserves the user's focus while providing the necessary "root" context for comparison.

## 3. Core Problem 🚩

- **Performance Bottleneck:** Excessive DOM nodes and Portal overhead cause global UI stuttering.
- **Context Leakage:** Users see irrelevant base tokens when they specifically want to focus on an alias file.
- **Navigational Disruption:** Hard jumps between files make it difficult to remember the original alias being inspected.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Strict Focus Filtering** | Must Have | Render only ONE table if `isJsonFocus` is true |
| **Tooltip Singleton** | Must Have | One single shared overlay for all rows to fix lag |
| **Dual-Expand Jump** | Must Have | Keep alias file visible and expand foundation file on jump |
| **Resolved Swatch Fix** | Must Have | Ensure `bg={token.resolvedValue}` is always used |
| **Highlight Animation** | Should Have | Smooth fade-in/out for jumped-to tokens |

## 5. Technical Approach 🏗️

- **Singleton Pattern:** Implement `activeHoverToken` state in `TokenViewer`. `TokenTable` rows will trigger `onMouseEnter` to update this shared state.
- **Rendering Switch:** Refactor JSX in `TokenViewer` to use a conditional: `isJsonFocus ? <SingleTable /> : <MasterSections />`.
- **Improved Jump:** Update `handleJump` to append the foundation file to `openItems` and use `expandedMaster` state to ensure the Foundation group is visible.
- **Performance:** Remove `<Portal>` and `<Tooltip>` from `TokenTable.tsx` entirely.

## 6. Success Criteria ✅

- [ ] Global UI lag is eliminated during hover.
- [ ] Clicking an alias file shows ONLY that file's contents.
- [ ] Clicking a reference expands the foundation area and highlights the root token while staying on the current alias.

## 7. Estimated Timeline ⏳

- 1 Day.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/053-S1-IDEA-high-performance-inspector.md` to define the Singleton and Filtering schema.
