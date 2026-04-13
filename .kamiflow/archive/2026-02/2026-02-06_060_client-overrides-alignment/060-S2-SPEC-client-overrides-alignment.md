# 📋 SPEC: High-Fidelity Client Overrides

**ID:** 060
**Type:** SPEC
**Slug:** client-overrides-alignment
**Status:** DRAFT

---

## 1. Goal 🎯

Create category-specific override stubs for Brand-A that perfectly mirror the global schema for colors, typography, and breakpoints.

## 2. Lock 2: Schema & Layout 🔒

### Target Location
`tokens/clients/brand-a/projects/app-1/`

### File 1: `colors.json`
**Hierarchy to Mirror:**
- `color.white`
- `color.black`
- `color.neutral.[50-950]`
- `color.lime.[100-900]`
- `color.olive.[100-900]`
- `color.emerald.[100-900]`
- `color.green.[100-900]`
- `color.amber.[100-900]`
- `color.red.[100-900]`
- `color.blue.[100-900]`

### File 2: `typography.json`
**Hierarchy to Mirror:**
- `fontFamily.base`
- `fontFamily.heading`
- `fontFamily.mono`
- `fontWeight.[thin-extrabold]`
- `fontSize.scale[0-12]`
- `fontLeading.[none-loose]`

### File 3: `breakpoints.json`
**Hierarchy to Mirror:**
- `breakpoint.xs`
- `breakpoint.sm`
- `breakpoint.md`
- `breakpoint.lg`
- `breakpoint.xl`
- `breakpoint.2xl`

## 3. Technical Strategy 🏗️

- **Value Format:** Every leaf node MUST use the `$value` key to be valid.
- **Empty Values:** Use empty strings `""` for strings and suitable numbers (e.g. `0`) for scales.
- **W3C Types:** Preserve `$type` keys where they exist in global base to ensure validator passes.

## 4. User Stories 👤

- **As a Brand Architect,** I want to see exactly which colors I can override for Brand-A so I don't accidentally miss a neutral shade or invent a non-standard key name.
- **As a Developer,** I want the client override files to match the global structure so the Style Dictionary build process is 100% predictable.

---

**Lock 1 Applied:** Context anchored to global base files.
**Lock 2 Applied:** Defined specific hierarchies for mirroring before file creation.
