# 💡 IDEA: High-Performance Outline Observer

**ID:** 072
**Type:** IDEA
**Slug:** outline-observer-navigation
**Status:** APPROVED
**Chosen Option:** Option C (The Observer Node)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/TokenViewer.tsx`: Uses `MasterSection` which needs IDs and sticky refactor.
- `src/components/explorer/ToCOutline.tsx`: Needs to transition from a list to an observer-based tracker.

✅ **Functions Verified:**
- `ToCOutline.scrollTo`: Currently non-functional due to ID mismatches.

⚠️ **Assumptions Made:**
- We will use `IntersectionObserver` to track which `MasterSection` is in view.
- To achieve the "Push" behavior for sticky headers, we will ensure they have the same `top` offset and rely on the natural DOM order + `bg` opacity.

🚫 **Hallucination Risks:** None. IntersectionObserver is a browser standard.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Elevate the navigation experience by building a professional IDE-grade Table of Contents (ToC). The new ToCOutline will not only allow users to jump between Semantic and Foundation layers via a hierarchical file list but will also "sync" in real-time. As you scroll through hundreds of tokens, the outline will intelligently highlight the active group, providing constant orientation within the design system.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You noted that clicking the outline currently does nothing and that sticky headers overlap incorrectly. You specifically requested a hierarchy (Semantic/Foundation -> Files) and a pulsing visual feedback.
- **Why this option?** Option C is the "Gold Standard". By implementing an observer, we fix the navigation bug while simultaneously creating a dynamic UI that responds to the user's scroll position, making the manager feel like a native application rather than a simple web page.

## 3. Core Problem 🚩

- **Broken Anchors:** No shared ID system between the Outline and the Viewer content.
- **Sticky Conflicts:** Overlapping headers with identical `top` values create a "double-stack" eyesore.
- **Lost Context:** In long lists, users lose track of whether they are in Foundation or Semantic tokens.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Hierarchical ToC** | Must Have | Group files under Semantic/Foundation titles. |
| **Pulsing Highlights** | Must Have | Flash blue/gray when clicking a link. |
| **Scroll Sync** | Must Have | Outline reflects the section currently in view. |
| **Sticky Push Fix** | Must Have | Ensure new headers cover old ones cleanly. |
| **Fixed ToC** | Must Have | Ensure the Outline sidebar follows the page. |

## 5. Technical Approach 🏗️

1. **ID Standardization:** Assign `id="section-semantic"` and `id="section-foundation"` to the MasterSection containers.
2. **Intersection Logic:** In `ToCOutline.tsx`, implement an `IntersectionObserver` that tracks the two section IDs.
3. **Pulsing Logic:** Create a `handleJump` wrapper that applies a temporary `animate-pulse` class or style to the target section header.
4. **Sticky Refactor:** Update `MasterSection` to use `top="0"` (or the height of the global header) and ensure `bg` is fully opaque to hide the header behind it.
5. **Layout sync:** Wrap the `ToCOutline` in a `position="sticky"` box with correct parent height constraints.

## 6. Success Criteria ✅

- [ ] Clicking a file in the ToC scrolls the viewer to the correct Master Section.
- [ ] The target section header pulses with color upon arrival.
- [ ] Scrolling down causes the Foundation header to cover/push the Semantic header.
- [ ] The ToC sidebar remains visible and tracks active sections during scroll.

## 7. Estimated Timeline ⏳

1 Day (Observer integration + CSS polish).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/072-S1-IDEA-outline-observer-navigation.md` to create detailed specification.
