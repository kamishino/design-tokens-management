# 📋 SPEC: Studio Inspector Mode (Playground V2)

**ID:** 088
**Type:** SPEC
**Slug:** studio-inspector-mode
**Status:** DRAFT
**Parent IDEA:** [088-S1-IDEA-studio-inspector-mode.md](./088-S1-IDEA-studio-inspector-mode.md)

---

## 1. Objective 🎯
Implement an interactive "Inspect Mode" in the Design Studio that allows users to click on UI elements to verify and edit their underlying design tokens via the Floating Lab.

## 2. User Stories 👤
- **As a Designer**, I want to click on a button and see exactly which color and font tokens it uses, so I can tweak them without searching.
- **As a Developer**, I want to instrument my components with token metadata so they are inspectable.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 `StudioState`
```typescript
interface StudioState {
  isInspectMode: boolean;
  selectedTokenIds: string[]; // List of IDs to filter the Lab by
  inspectTarget: HTMLElement | null; // For highlighting
}
```

### 3.2 DOM Contract
Elements participating in inspection must have:
- `data-inspect="[label]"`: Human readable name (e.g., "Primary Button").
- `data-tokens="[id1],[id2]"`: Comma-separated list of token IDs used.

## 4. Acceptance Criteria ✅
- [ ] Studio Toolbar has an "Inspect" toggle.
- [ ] `LandingPage` components (Hero Button, Feature Card) have `data-tokens` attributes.
- [ ] Clicking an element in Inspect Mode prevents default action and updates `selectedTokenIds`.
- [ ] `FloatingLab` accepts `filteredIds` and filters its list accordingly.
- [ ] Highlighting overlay appears on hover in Inspect Mode.

## 5. Implementation Strategy 🏗️
- **Phase 1: Instrumentation**: Update `LandingPage` elements with data attributes.
- **Phase 2: Controller**: Add event delegation in `StudioView` to catch clicks.
- **Phase 3: Lab Integration**: Update `FloatingLab` to support "Filter Mode".

## 6. Edge Cases 🚩
- **Nested Elements**: Click on a `Text` inside a `Button`. Should bubble up to show both text and container tokens.
- **Missing Tokens**: If `data-tokens` contains an invalid ID, the Lab should just ignore it.

---

**Next:** Generate S3-BUILD.
