# 🔨 BUILD: Studio Inspector Mode (Playground V2)

**ID:** 088
**Type:** BUILD
**Slug:** studio-inspector-mode
**Status:** DRAFT
**Parent SPEC:** [088-S2-SPEC-studio-inspector-mode.md](./088-S2-SPEC-studio-inspector-mode.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/studio/StudioView.tsx`: Main controller.
    - `src/components/playground/FloatingLab.tsx`: Token editor.
    - `src/components/studio/templates/LandingPage.tsx`: Template to instrument.
- **Current State:**
    - `StudioView` renders templates directly.
    - `FloatingLab` is not currently imported in `StudioView` (it's likely in `App.tsx` or similar). **Correction:** `FloatingLab` might need to be explicitly managed by `StudioView` or context.

## 2. Task List 📋

### Phase 1: Controller & State (`StudioView.tsx`)
- [ ] **Task 1.1: Add Inspect State.** `isInspectMode`, `selectedTokens`.
- [ ] **Task 1.2: Global Click Listener.** Capture clicks in the preview area.
- [ ] **Task 1.3: Overlay Logic.** Render a highlighter box over `hoveredElement`.
- [ ] **Task 1.4: Integrate FloatingLab.** Ensure `FloatingLab` is rendered (or communicated with) and receives `filteredIds`.

### Phase 2: Instrumentation (`LandingPage.tsx`)
- [ ] **Task 2.1: Instrument Hero Section.** Add `data-inspect` and `data-tokens` to the main CTA button.
- [ ] **Task 2.2: Instrument Feature Grid.** Add metadata to cards.

### Phase 3: Floating Lab Upgrade (`FloatingLab.tsx`)
- [ ] **Task 3.1: Filter Prop.** Add `activeTokenIds?: string[]` prop.
- [ ] **Task 3.2: Filter Logic.** If prop is present, hide tokens not in the list.

## 3. Detailed Execution Steps

### Step 1.4: Floating Lab Architecture
Since `FloatingLab` is likely a sibling or global, we might need to pass the state *down* if it's rendered inside `StudioView` (which seems to be the case based on context, or we need to add it).
*Check:* `StudioView` does NOT currently render `FloatingLab`.
*Plan:* We will render `FloatingLab` inside `StudioView` to give it direct control, OR use a Context. For MVP, rendering it inside is safer.

### Step 2.1: Token Mapping
Example:
```tsx
<Button 
  data-inspect="Hero CTA" 
  data-tokens="action.primary.bg,action.primary.text" 
  ...>
```

---

**Next:** Generate S4-HANDOFF.
