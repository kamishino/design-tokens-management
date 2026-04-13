# 🌉 HANDOFF: High-Fidelity Studio Theming

**ID:** 093
**Type:** HANDOFF
**Slug:** high-fidelity-studio-theming
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Synchronize the Studio templates with the 5 semantic color token channels to enable full-theme browser tuning.

## 2. Context Package 📦
- **S1-IDEA:** [093-S1-IDEA-high-fidelity-studio-theming.md](./093-S1-IDEA-high-fidelity-studio-theming.md)
- **S2-SPEC:** [093-S2-SPEC-high-fidelity-studio-theming.md](./093-S2-SPEC-high-fidelity-studio-theming.md)
- **S3-BUILD:** [093-S3-BUILD-high-fidelity-studio-theming.md](./093-S3-BUILD-high-fidelity-studio-theming.md)

## 3. Constraints 🔒
- **Retention:** Keep `gray.50` for secondary elevations as requested.
- **Mapping:** 
    - `--brandPrimary`: CTA Buttons / Active
    - `--brandSecondary`: Ghost Buttons / Borders
    - `--brandAccent`: Highlight Badges / Price tags
    - `--textPrimary`: Main Headings / Body
    - `--bgCanvas`: Primary Sections

## 4. The Battle Plan 🔨

### ProductDetail.tsx
1.  Apply `--bgCanvas` to main background.
2.  Apply `--textPrimary` to all headings/body.
3.  Apply `--brandAccent` to the Special Edition badge and Price tag.
4.  Apply `--brandSecondary` to breadcrumb hover and outlined borders.

### Dashboard.tsx
1.  Apply `--bgCanvas` to dashboard background.
2.  Apply `--brandAccent` to positive trend indicators.
3.  Apply `--brandSecondary` to table separators and sidebar borders.

### LandingPage.tsx
1.  Apply `--bgCanvas` to hero section.
2.  Apply `--brandAccent` to tagline badge.
3.  Apply `--brandSecondary` to secondary CTA button.

## 5. Verification Contract ✅
- [ ] Studio live-tuning updates price color.
- [ ] Studio live-tuning updates background sections.
- [ ] Lint pass.

---

**Execution starts now.**
