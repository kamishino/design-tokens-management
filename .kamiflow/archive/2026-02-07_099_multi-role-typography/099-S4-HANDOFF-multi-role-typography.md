# 🌉 HANDOFF: Multi-Role Typography Studio

**ID:** 099
**Type:** HANDOFF
**Slug:** multi-role-typography
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Implement a 3-role font selection system (Heading, Body, Code) and refactor the Studio templates to use this new hierarchy.

## 2. Context Package 📦
- **S1-IDEA:** [099-S1-IDEA-multi-role-typography.md](./099-S1-IDEA-multi-role-typography.md)
- **S2-SPEC:** [099-S2-SPEC-multi-role-typography.md](./099-S2-SPEC-multi-role-typography.md)
- **S3-BUILD:** [099-S3-BUILD-multi-role-typography.md](./099-S3-BUILD-multi-role-typography.md)

## 3. The Battle Plan 🔨

### Step 1: FloatingLab.tsx
- Update the Font trigger to show a summary of all 3 fonts.
- Update `handleFontSelect` to handle role-based updates.

### Step 2: FontExplorer.tsx
- Add a Role Switcher (Heading | Body | Code).
- If Role is "Code", filter by "Monospace" and hide/disable other categories.

### Step 3: Templates
- Update `LandingPage`, `Dashboard`, and `ProductDetail` to use role-specific CSS variables.

---

**Execution starts now.**
