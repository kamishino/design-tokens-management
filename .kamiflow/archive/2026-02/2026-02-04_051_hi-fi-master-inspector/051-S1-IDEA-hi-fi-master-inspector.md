# 💡 IDEA: High-Fidelity Master Inspector

**ID:** 051
**Type:** IDEA
**Slug:** hi-fi-master-inspector
**Status:** APPROVED
**Chosen Option:** Option B (The Hi-Fi Master Accordion)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: The main orchestrator where partitioning happens.
- `src/components/docs/TokenTable.tsx`: Where `RootValueTooltip` is defined.
- `src/utils/token-graph.ts`: Contains the resolution logic for root values.

✅ **Functions Verified:**
- `resolveTerminalValue`: Successfully resolves reference chains to terminal values.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Transform the Token Viewer into a pro-grade inspector by physically separating the **Application Layer** (Semantic/Alias) from the **System Layer** (Base Primitives). We will upgrade the hover experience to use **Portal-based Absolute Tooltips**, ensuring that inspecting root values never causes layout shifts or row expansion, maintaining a rock-solid UI during complex navigation.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** Mixing two functionally different layers (Semantic vs Foundation) into a single visual flow reduces clarity. Current tooltips risk shifting the row height if not properly portaled and positioned absolutely.
- **Why this option?** This approach provides maximum visual hierarchy. By decoupling the tooltips from the table's layout flow using Portals, we achieve a "floating inspector" feel that doesn't interfere with the data grid's stability.

## 3. Core Problem 🚩

- **Mixed Contexts:** Semantic tokens and Base tokens feel like they are at the same level, which is conceptually incorrect.
- **Layout Jitter:** Hovering over items causes slight pixel shifts or expansion, breaking the professional "monospaced" feel.
- **Visibility Issues:** Tooltips inside table cells can be clipped by parent containers with `overflow: hidden`.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Physical Group Split** | Must Have | Render Semantic and Foundation into two distinct visual blocks |
| **Portal Tooltip Upgrade** | Must Have | Move Tooltip content to a Portal to escape the layout flow |
| **Absolute Positioning** | Must Have | Ensure tooltip appearance does not affect root item size |
| **Relative-to-Root Logic** | Must Have | Tooltip anchors to the reference link but floats independently |
| **Visual Separation** | Should Have | Use distinct background colors or dividers between master groups |

## 5. Technical Approach 🏗️

- **Layout Refactor:** In `TokenViewer.tsx`, move the render logic for `semanticCats` and `foundationCats` into two separate parent containers with distinct styles.
- **Portal Integration:** Wrap the `Tooltip.Content` in `TokenTable.tsx` with a `Portal` component.
- **Layout Stability:** Enforce `table-layout: fixed` and strict row heights to prevent any dynamic resizing.
- **Advanced UI:** Use Chakra UI's `positioning` prop for the Tooltip to handle the absolute offset correctly.

## 6. Success Criteria ✅

- [ ] Semantic tokens always appear in the top section, clearly separated from Base tokens.
- [ ] Hovering over a reference shows a floating tooltip that does not push other elements.
- [ ] No clipping of tooltips at the edges of the table or viewport.

## 7. Estimated Timeline ⏳

- 1 Day.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/051-S1-IDEA-hi-fi-master-inspector.md` to define the Portal and Layout schema.
