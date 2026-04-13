# 🌉 HANDOFF: High-Contrast Typography Gallery

**ID:** 095
**Type:** HANDOFF
**Slug:** hi-fi-font-explorer
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Enhance the Font selection experience by showing active state in the Floating Bar and making font names the visual focus of the gallery cards.

## 2. Context Package 📦
- **S1-IDEA:** [095-S1-IDEA-hi-fi-font-explorer.md](./095-S1-IDEA-hi-fi-font-explorer.md)
- **S2-SPEC:** [095-S2-SPEC-hi-fi-font-explorer.md](./095-S2-SPEC-hi-fi-font-explorer.md)
- **S3-BUILD:** [095-S3-BUILD-hi-fi-font-explorer.md](./095-S3-BUILD-hi-fi-font-explorer.md)

## 3. Constraints 🔒
- Use **16px Bold** for font names in cards.
- Ensure the Floating Bar trigger reflects the current typeface family.

## 4. The Battle Plan 🔨

### FloatingLab.tsx
1.  Parse `overrides['--fontFamilyBase']` to get the clean family name.
2.  Update the `Button` label.

### FontExplorer.tsx
1.  Flip `FontCard` layout:
    - Top: `font.family` (Large, Bold, custom font-family).
    - Bottom: `previewText` (Small, muted).
2.  Add checkmark icon for `isSelected`.

## 5. Verification Contract ✅
- [ ] Active font name visible in Floating Bar.
- [ ] Font names clearly legible in gallery.
- [ ] Checkmark appears on selection.

---

**Execution starts now.**
