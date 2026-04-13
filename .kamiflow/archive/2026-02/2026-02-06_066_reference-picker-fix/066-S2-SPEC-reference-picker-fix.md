# 📋 SPEC: Reference Picker Interaction Fix

**ID:** 066
**Type:** SPEC
**Slug:** reference-picker-fix
**Status:** DRAFT

---

## 1. Goal 🎯

Refactor the `ReferencePicker` to use Chakra UI's native `Popover` components, ensuring it is interactive and scrollable within the `TokenEditModal` without focus-trap interference.

## 2. Lock 2: Schema & Props 🔒

### `ReferencePicker` Props Refactor
We will remove the manual positioning prop (`anchorRect`) and wrap the list in Popover-standard components.

```typescript
interface ReferencePickerProps {
  tokens: TokenDoc[];
  searchTerm: string;
  filterType: string;
  onSelect: (tokenName: string) => void;
}
```

### Component Structure
```tsx
<PopoverRoot open={isOpen} onOpenChange={...}>
  <PopoverTrigger>...</PopoverTrigger>
  <PopoverContent>
    <PopoverBody>
       {/* Filtered Token List */}
    </PopoverBody>
  </PopoverContent>
</PopoverRoot>
```

## 3. Interaction Architecture 🏗️

### Focus Management
- **PopoverRoot:** Set `autoFocus={false}` to prevent the picker from stealing focus from the input field while typing.
- **Pointer Events:** The `PopoverContent` will naturally handle pointer events, allowing the `onClick` on list items to fire before the modal's background logic.

### Scrolling
- **PopoverBody:** Add `maxH="300px"` and `overflowY="auto"` to ensure the list is scrollable independently of the modal.

## 4. Technical Strategy 🏗️

1. **Move Wrapper Logic:** Move the `isOpen` control from the Modal's local state to the `PopoverRoot` inside the Modal.
2. **Anchor Alignment:** The `PopoverTrigger` will wrap the existing `Group` (Value Input + Link Button).
3. **Portal Cleanup:** Remove the manual `<Portal>` and `VStack` absolute positioning in `ReferencePicker.tsx`.

---

**Lock 1 Applied:** Context anchored to `src/components/ui/popover.tsx` and `TokenEditModal.tsx`.
**Lock 2 Applied:** Defined the new component hierarchy and focus settings before implementation.
