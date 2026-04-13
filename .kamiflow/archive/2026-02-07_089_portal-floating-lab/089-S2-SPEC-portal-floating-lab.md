# 📋 SPEC: Portal-Based Floating Lab

**ID:** 089
**Type:** SPEC
**Slug:** portal-floating-lab
**Status:** DRAFT
**Parent IDEA:** [089-S1-IDEA-portal-floating-lab.md](./089-S1-IDEA-portal-floating-lab.md)

---

## 1. Objective 🎯
Fix the positioning issue of the Floating Lab by rendering it into a Portal, ensuring it remains fixed relative to the viewport.

## 2. User Stories 👤
- **As a Designer**, I want the Floating Lab to always be visible at the bottom of my screen so I can edit tokens while scrolling through long templates.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Component Structure
```jsx
<Portal>
  <VStack position="fixed" bottom="8" left="50%" ...>
    {/* Content */}
  </VStack>
</Portal>
```

## 4. Acceptance Criteria ✅
- [ ] `FloatingLab` component renders inside a Portal.
- [ ] Position is strictly fixed to viewport bottom.
- [ ] Filter banner (Inspect Mode) is attached to the Lab.

## 5. Implementation Strategy 🏗️
- **Refactor `FloatingLab.tsx`**:
  - Wrap return statement in `<Portal>`.
  - Adjust container styling to ensure centering works (`transform="translateX(-50%)"`).

## 6. Edge Cases 🚩
- **Event Bubbling**: React Portals propagate events to the logical parent. This is good for our `StudioView` click handler (it will see clicks from the Lab and we already ignore them).

---

**Next:** Generate S3-BUILD.
