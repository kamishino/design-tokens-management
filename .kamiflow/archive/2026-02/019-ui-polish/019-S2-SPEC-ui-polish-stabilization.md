# 🏭 SPECIFICATION: UI Polish & Component Stabilization

**ID:** 019
**Type:** SPEC
**Slug:** ui-polish-stabilization
**Parent:** 019-S1-IDEA-ui-polish-stabilization.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a professional Design Token Hub.
- **Core Painkiller:** Resolving UI bugs and improving visual consistency.

## 1. User Stories 👤

- **Story:** As a **Developer**, I want the **Settings to appear in a Modal** so that I can configure my environment in a focused overlay.
  - _Acceptance:_ A centered dialog (size lg) opens when clicking the settings gear.
- **Story:** As a **UI Designer**, I want **all dropdowns to look consistent** with the design system.
  - _Acceptance:_ All native `<select>` elements are replaced with Chakra UI `Select` components.
- **Story:** As a **Power User**, I want to **use the IDE menu without affecting the accordion** state.
  - _Acceptance:_ Clicking any part of the `IdeMenuButton` prevents the `AccordionItem` from toggling.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { createListCollection } from "@chakra-ui/react"

// 1. IDE Collection
export const ideCollection = createListCollection({
  items: [
    { label: "Windsurf", value: "windsurf" },
    { label: "VS Code", value: "vscode" },
    { label: "Cursor", value: "cursor" },
  ],
})

// 2. Project Collection (Dynamic)
// Calculated in-component from manifest data
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `SettingsModal(props: { open: boolean, onOpenChange: (open: boolean) => void })`
  - *Internal:* Uses `useAppSettings` to bind fields.
- **Component:** `ChakraSelect(props: { label: string, collection: any, value: string[], onValueChange: (val: string[]) => void })`
  - *Utility:* Wrapper around Chakra's complex Select API for simplicity.

## 4. Business Logic & Workflows 🧠

1.  **Event Bubble Prevention:**
    - Root of `IdeMenuButton`: Add `onClick={(e) => e.stopPropagation()}`.
    - Ensure `MenuRoot` and its items also stay isolated.

2.  **Select Refactor Pattern:**
    ```tsx
    <SelectRoot collection={collection} value={[value]} onValueChange={(e) => onChange(e.value[0])}>
      <SelectTrigger>
        <SelectValueText placeholder="Select..." />
      </SelectTrigger>
      <SelectContent>
        {collection.items.map((item) => (
          <SelectItem item={item} key={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectRoot>
    ```

3.  **Modal Implementation:**
    - Replace `DrawerRoot` with `DialogRoot`.
    - Map `DrawerContent` -> `DialogContent`.
    - Map `DrawerHeader` -> `DialogHeader`.
    - Map `DrawerBody` -> `DialogBody`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Propagation:** Clicking `IdeMenuButton` -> Accordion `onValueChange` is NOT called.
- **TC-2: Modal Rendering:** Verify that `DialogRoot` correctly reflects the `open` prop.
- **TC-3: Select Binding:** Changing a Chakra Select correctly updates the underlying state (Project or IDE).

### Assertion Strategy
- **Manual Verification:** Confirm no accordion toggles on IDE link clicks.
- **Console Check:** Ensure no React warnings about "uncontrolled" Select components.

## 5. UI/UX Specifications 🎨

- **Dialog Size:** `lg` (approx 600px width).
- **Placement:** Centered on screen.
- **Select Styling:** Floating label pattern if possible, or clean bordered input style.

## 6. Integration Points 🔗

- **SettingsDrawer.tsx:** Will be replaced by `SettingsModal.tsx`.
- **TokenViewer.tsx:** Main update target for Selects and Modal trigger.

## 7. Non-Goals & Constraints ⛔

- No functional changes to the settings themselves (only UI migration).
- No changes to the Token Documentation site beyond Select refactoring.
