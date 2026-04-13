# 💡 IDEA: Precision ToC Navigation

**ID:** 074
**Type:** IDEA
**Slug:** precision-toc-navigation
**Status:** APPROVED
**Chosen Option:** Option A (The First-Row Anchor)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/docs/TokenTable.tsx`: Identified the `sortedTokens.map` loop.
- `src/components/explorer/ToCOutline.tsx`: Identified the `scrollTo` and link rendering logic.

✅ **Functions Verified:**
- `ToCOutline.scrollTo`: Currently only targets `section-` IDs.
- `TokenTable`: Needs to be updated to track file transitions.

⚠️ **Assumptions Made:**
- We will sanitize file paths (remove slashes/dots) to create valid DOM IDs like `file-tokens-global-base-colors-json`.
- The pulsing effect will be applied to the entire row for 1 second to give the user visual feedback of the target location.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the Table of Contents from a simple section-jumper into a high-precision navigation tool. Users can click any specific file in the outline and be transported directly to the exact row where that file's data begins. This "Row-Level Awareness" ensures that even in consolidated views, the user never feels lost within the vast landscape of design tokens.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that clicking subcategories (files) in the outline doesn't scroll to the right place. You want precision scrolling and visual pulsing at the row level.
- **Why this option?** Option A is the most efficient and least intrusive. It keeps the table layout exactly as it is but adds "invisible" anchor points to the DOM. This allows the outline to "point" directly to data while maintaining the aesthetic integrity of the master grid.

## 3. Core Problem 🚩

- **Vague Navigation:** Outline links currently only jump to the top of massive master sections (Semantic/Foundation).
- **Selection Blindness:** After jumping, users have to scan the table to find the specific file they clicked.
- **Missing Anchors:** The DOM currently has no knowledge of where one file's tokens end and another's begin within the table rows.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Row Anchors** | Must Have | Inject unique IDs into the first row of each file. |
| **Precision Scroll** | Must Have | Update ToC to target specific file anchors. |
| **Row Pulsing** | Must Have | Visual feedback when arriving at a target row. |
| **Sanitized IDs** | Must Have | Convert file paths to valid CSS/DOM identifiers. |
| **Top-Level Fallback** | Should Have | Scroll to Section Top if file is empty or missing. |

## 5. Technical Approach 🏗️

1.  **Anchor Injection:** Update `TokenTable.tsx`. During the `.map` loop, track the previous token's `sourceFile`. If the current token's file is different, add an `id={`file-${sanitize(token.sourceFile)}`}` to the `TokenRow`.
2.  **Navigation logic:** Update `ToCOutline.tsx`.
    - Refactor `scrollTo` to handle both `type` (master section) and `fileId` targets.
    - Implement `scroll-margin-top` on the row anchors to account for sticky headers.
3.  **Visual Polish:** Use a CSS animation or temporary style injection to pulse the background of the target row.

## 6. Success Criteria ✅

- [ ] Clicking "colors.json" in the outline scrolls the table directly to the first color token.
- [ ] The target row flashes blue/gray for 1 second upon arrival.
- [ ] If a file has 0 tokens, clicking it scrolls to the top of its parent group (Semantic or Foundation).

## 7. Estimated Timeline ⏳

0.5 Days (Logic integration + ID mapping).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/074-S1-IDEA-precision-toc-navigation.md` to create detailed specification.
