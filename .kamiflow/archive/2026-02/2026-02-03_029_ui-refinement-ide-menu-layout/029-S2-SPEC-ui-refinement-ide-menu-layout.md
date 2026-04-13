# 📋 SPEC: UI Refinement - Simplified IDE Menu & Layout Alignment

**ID:** 029
**Type:** SPEC
**Slug:** ui-refinement-ide-menu-layout
**Status:** DRAFT
**Reference:** `029-S1-IDEA-ui-refinement-ide-menu-layout.md`

---

## 1. Overview 🎯

This specification details the transition from a complex "Split Button" IDE trigger to a minimalist "More Actions" menu integrated directly into the `AccordionItemTrigger`'s document flow. This solves the layout shift and misalignment issues caused by absolute positioning.

## 2. User Stories 👤

- **As a Developer,** I want a clean, unobtrusive way to open tokens in my IDE.
- **As a UI Consumer,** I want the interface to be stable and predictable, with action buttons aligned naturally with control elements.

## 3. Data Models & Schemas 🧱 (Lock 2)

### 3.1 Component Props

**IdeMenuButtonProps**
```typescript
interface IdeMenuButtonProps {
  filename: string; // The ID of the category/file to open
}
```

### 3.2 Visual Schema

**IdeMenuButton Structure:**
```
[AppMenuRoot]
  └─ [MenuTrigger asChild]
     └─ [IconButton]
        ├─ icon: <LuMoreHorizontal />
        ├─ variant: "ghost"
        ├─ size: "xs"
        └─ color: "gray.400" (visible on hover/active)
```

**CategoryAccordionItem Header Flow:**
```
[AccordionItemTrigger]
  └─ [HStack (Gap 4, flex 1)]
     ├─ [Heading (Title + Count)]
     └─ [IdeMenuButton (Integrated)]
  └─ [AccordionIndicator (Native Chevron)]
```

## 4. Technical Logic ⚙️

### 4.1 Integration Logic
The `IdeMenuButton` will be removed from its `Box` wrapper (which used `position: absolute`) and placed directly as a child of `AccordionItemTrigger`. 

Because `AccordionItemTrigger` wraps its children in an `HStack` with `flex="1"`, placing the button after the title will push it to the far right of the content area, sitting immediately before the native Chevron (indicator).

### 4.2 Event Handling
To prevent the Accordion from toggling when the IDE menu is clicked:
- Wrap `IdeMenuButton` in a `Box` or `span`.
- Add `onClick={(e) => e.stopPropagation()}` to this wrapper.

### 4.3 Hover State Preservation
The `isHovered` state in `CategoryAccordionItem` will be maintained to control the `opacity` of the `IdeMenuButton`, keeping the UI clean when not in use.

## 5. Acceptance Criteria ✅

- [ ] `IdeMenuButton` is a single button with `...` (`LuMoreHorizontal`) icon.
- [ ] No split-button border or divider.
- [ ] Button is positioned strictly between the title and the accordion chevron.
- [ ] Clicking the button opens the menu without toggling the accordion.
- [ ] Button is invisible/low-opacity until the row is hovered.

## 6. Implementation Plan 🚀

1.  **Modify `IdeMenuButton.tsx`:**
    - Update imports to include `LuMoreHorizontal`.
    - Remove `inline-grid` layout and `Link` primary action.
    - Set `MenuTrigger` to be the primary `IconButton`.
2.  **Modify `CategoryAccordion.tsx`:**
    - Remove absolute positioning logic.
    - Reposition `<IdeMenuButton />` inside `<AccordionItemTrigger />`.
    - Add stop propagation wrapper.
