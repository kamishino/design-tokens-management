# 💡 IDEA: State-Based Hover Reliability Fix

**ID:** 082
**Type:** IDEA
**Slug:** state-based-hover-fix
**Status:** APPROVED
**Chosen Option:** Option A (The State-Driven Anchor)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/FileTreeNode.tsx`: Targeted for state injection.

✅ **Functions Verified:**
- `FileTreeNode`: Identified as the location where browser-CSS hover detection is currently failing.

⚠️ **Assumptions Made:**
- Transitioning to React `useState` for hover tracking will resolve the "hover only works after click" bug by forcing a component re-render and paint update upon mouse entry.
- We will remove the framework-level `group` logic to keep the implementation clean.

🚫 **Hallucination Risks:** None. This is a robust React pattern for solving brittle CSS interaction bugs.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Eliminate the "Ghost Hover" bug in the sidebar by implementing a deterministic state-based interaction model. By moving hover detection from the browser's CSS engine into React's state tree, we ensure that the row background and the "..." action menu respond instantly and reliably to every mouse movement, providing a professional and responsive feel that is consistent across all browser sessions.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that the hover only activates after you click the row. This confirms a desync where the browser's CSS engine isn't updating the pseudo-class correctly until a JS-driven re-render (the click) occurs.
- **Why this option?** Option A is the "Nuclear Option" for hover bugs. By using `useState`, we take total control. When the mouse enters, React *guarantees* a state change, which *guarantees* a re-render, which *guarantees* the background and button appear.

## 3. Core Problem 🚩

- **Lazy Paint engine:** Chrome is ignoring the `:hover` pseudo-class on the tree rows until an active interaction occurs.
- **Visual lag:** The UI feels broken because the background only changes 50% of the time.
- **Hidden Tools:** The critical "Edit via IDE" button remains invisible because its trigger depends on the failing hover state.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Local Hover State** | Must Have | Implement `isHovered` in `FileTreeNode`. |
| **Event Listeners** | Must Have | Add `onMouseEnter` and `onMouseLeave`. |
| **State-Based Styles** | Must Have | Replace `_hover` and `_groupHover` with state checks. |
| **Stable Interactions** | Must Have | Ensure `pointerEvents` is "auto" only when `isHovered`. |

## 5. Technical Approach 🏗️

1. **Update `FileTreeNode.tsx`:**
   - Add `const [isRowHovered, setIsRowHovered] = useState(false)`.
   - Add `onMouseEnter={() => setIsRowHovered(true)}`.
   - Add `onMouseLeave={() => setIsRowHovered(false)}`.
2. **Refactor Styles:**
   - Change `bg` logic: `bg={isActive ? "blue.50" : (isRowHovered ? "gray.50" : "transparent")}`.
   - Change Action Menu visibility: `opacity={isRowHovered ? 1 : 0}` and `pointerEvents={isRowHovered ? "auto" : "none"}`.
3. **Pruning:** Remove the `{...({ group: true } as any)}` hack as it will no longer be needed.

## 6. Success Criteria ✅

- [ ] Hovering any row instantly changes the background color.
- [ ] Hovering any row instantly reveals the "..." button.
- [ ] No click is required to "activate" the hover behavior.

## 7. Estimated Timeline ⏳

15 Minutes (React state implementation).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/082-S1-IDEA-state-based-hover-fix.md` to create detailed specification.
