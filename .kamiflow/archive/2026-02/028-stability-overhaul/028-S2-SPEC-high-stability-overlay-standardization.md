# 🏭 SPECIFICATION: High-Stability Overlay Hub & Total Standardization

**ID:** 028
**Type:** SPEC
**Slug:** high-stability-overlay-standardization
**Parent:** 028-S1-IDEA-high-stability-overlay-standardization.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub with rock-solid UX.
- **Core Painkiller:** Eliminating layout shifts and flickers from overlays while standardizing the entire component library.

## 1. User Stories 👤

- **Story:** As a **Technical Lead**, I want **standardized UI wrappers** so that all developers on the team automatically use the best positioning strategies without extra effort.
  - _Acceptance:_ `AppMenu` and `AppSelect` components exist and encapsulate the `fixed` positioning strategy.
- **Story:** As a **Power User**, I want the **IDE menu to be perfectly static** so that I don't experience visual jitter when opening it.
  - _Acceptance:_ The IDE button cluster uses a fixed grid layout and opening the menu content has no impact on the trigger's size.
- **Story:** As a **Designer**, I want **100% visual consistency** so that the tool feels premium and cohesive across all screens.
  - _Acceptance:_ All remaining native HTML inputs/selects are migrated to Chakra components.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// No new data models.
// Focus is on structural component refactoring and logic encapsulation.
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `AppMenu(props: MenuRootProps)`
  - *Logic:* Wraps `MenuRoot`, setting `strategy="fixed"` by default.
- **Component:** `AppSelect(props: SelectRootProps)`
  - *Logic:* Wraps `SelectRoot`, setting `strategy="fixed"` by default.
- **Component:** `IdeMenuButton`
  - *Refactor:* Use `display="grid"` for the container cluster.

## 4. Business Logic & Workflows 🧠

1.  **Frozen Layout Strategy:**
    - In `IdeMenuButton.tsx`, set the container to `display="grid"` with fixed column widths. This prevents flexbox from recalculating widths when the "active" or "open" data-attribute is added to the trigger.
2.  **Enforced Overlay Strategy:**
    - Create `src/components/ui/AppMenu.tsx`. This component will act as the single point of control for all menu overlays.
    - Create `src/components/ui/AppSelect.tsx`. This component will act as the single point of control for all select overlays.
3.  **Global UI Sweep:**
    - Update `FontExplorer.tsx`: Replace raw `<Input>` with standardized Chakra component.
    - Update `Dashboard.tsx`: Replace custom `Badge` with Chakra `Badge`.
    - Update all instances of `SelectRoot` to use the new `AppSelect` or explicitly apply the strategy.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Grid Stability:** Measure the width of `IdeMenuButton` before and during the menu open state. It must remain constant to the pixel.
- **TC-2: Fixed Enforcement:** Inspect `AppMenu` content in the browser; verify it has `position: fixed` applied via the positioning engine.
- **TC-3: Standard Audit:** Verify no `<input>` or `<select>` tags exist in the `src/` directory (excluding UI snippets).

### Assertion Strategy
- **Manual Verification:** Visual check for "flicker" reduction.
- **Snapshot Check:** Inspect DOM for correct Portal and Stacking context.

## 5. UI/UX Specifications 🎨

- **Layout:** Grid-based for high-density action clusters.
- **Visuals:** Pure glassmorphism for all App-level overlays.

## 6. Integration Points 🔗

- **IdeMenuButton.tsx:** Primary target for layout hardening.
- **AppMenu.tsx / AppSelect.tsx:** New core infrastructure.

## 7. Non-Goals & Constraints ⛔

- No change to the underlying `useAppSettings` logic.
- No change to the project manifest structure.

## 8. Open Questions ❓

- None.
