# 📋 SPEC: Robust Token Resolution and UI Guard

**ID:** 086
**Type:** SPEC
**Slug:** robust-token-resolution-ui-guard
**Status:** DRAFT
**Parent IDEA:** [086-S1-IDEA-robust-token-resolution-ui-guard.md](./086-S1-IDEA-robust-token-resolution-ui-guard.md)

---

## 1. Objective 🎯
Fix the token resolution failure where shadowed tokens resolve to their own reference string instead of the terminal hex value, and protect the UI from rendering invalid CSS.

## 2. User Stories 👤
- **As a Developer**, I want `resolveTerminalValue` to reliably return a hex code so I can use it in my app.
- **As a Designer**, I want to see the actual color in the swatch, not a broken box.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 Resolution Logic Update
```typescript
function resolveTerminalValue(token, map, depth) {
  // ...
  const parent = findParent(token, map);
  if (parent) {
    // Recurse on parent
    return resolveTerminalValue(parent, map, depth + 1);
  }
  // If no parent found, but value looks like a ref "{...}", try to strip and look up again?
  // No, the map lookup should handle the extraction.
  return token.value;
}
```

### 3.2 UI Guard
- `isColorValue` regex update: `/^(#|rgba?\(|hsla?\(|oklch\(|var\()|^[a-z]+$/i` (basic named colors support too).

## 4. Acceptance Criteria ✅
- [ ] `resolveTerminalValue` returns terminal values (not containing `{`).
- [ ] `TokenTable` does NOT render a `Box` if the background is not a valid color.
- [ ] Swatches for `action.primary-bg` appear correctly.

## 5. Implementation Strategy 🏗️
- **Refactor `resolveTerminalValue`**: Ensure it handles the "Shadowing" lookup correctly (already done in 085, but need to verify recursion return).
- **Hardening**: Add a regex check inside `resolveTerminalValue`: if the result starts with `{`, it's not done.
- **UI Update**: Implement strict `isColorValue` in `TokenTable.tsx`.

## 6. Edge Cases 🚩
- **Broken References**: If a token references a non-existent token, it returns the raw `{ref}` string. The UI must handle this gracefully (no swatch).

---

**Next:** Generate S3-BUILD.
