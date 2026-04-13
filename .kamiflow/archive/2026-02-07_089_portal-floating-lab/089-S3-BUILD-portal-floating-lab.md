# 🔨 BUILD: Portal-Based Floating Lab

**ID:** 089
**Type:** BUILD
**Slug:** portal-floating-lab
**Status:** DRAFT
**Parent SPEC:** [089-S2-SPEC-portal-floating-lab.md](./089-S2-SPEC-portal-floating-lab.md)

---

## 1. Reconnaissance Report 🔍 (Lock 3)

- **Target Files:**
    - `src/components/playground/FloatingLab.tsx`
- **Current State:**
    - Returns a `VStack` containing the banner and the main `Box`.
    - `VStack` has `gap={0}` but no positioning.
    - Inner `Box` has `position="relative"`. **Wait**, looking at previous code:
      - The *Banner* has `position` (none explicit, just flex layout).
      - The *Lab Box* has `position="relative"`.
      - **Correction:** The wrapper `VStack` needs to be the positioned element inside the Portal.

## 2. Task List 📋

### Phase 1: Portal Implementation (`FloatingLab.tsx`)
- [ ] **Task 1.1: Import Portal.** From `@chakra-ui/react`.
- [ ] **Task 1.2: Wrap & Position.** Wrap root `VStack` in `<Portal>`. Apply `position="fixed" bottom="8" left="50%" transform="translateX(-50%)" zIndex={2000}` to the `VStack`.
- [ ] **Task 1.3: Clean up inner styles.** Remove positioning from inner elements if they conflict.

## 3. Detailed Execution Steps

### Step 1.2: Positioning
The `VStack` acts as the container for both the Banner and the Lab.
```tsx
<Portal>
  <VStack 
    position="fixed" bottom="8" left="50%" transform="translateX(-50%)"
    zIndex={3000} // Higher than Studio Header (2000)
    gap={0} alignItems="center" w="fit-content"
  >
    {/* Banner */}
    {/* Lab Box */}
  </VStack>
</Portal>
```

---

**Next:** Generate S4-HANDOFF.
