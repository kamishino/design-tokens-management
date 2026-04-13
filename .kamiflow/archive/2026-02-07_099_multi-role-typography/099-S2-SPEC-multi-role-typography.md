# 📋 SPEC: Multi-Role Typography Studio

**ID:** 099
**Type:** SPEC
**Slug:** multi-role-typography
**Status:** DRAFT
**Parent IDEA:** [099-S1-IDEA-multi-role-typography.md](./099-S1-IDEA-multi-role-typography.md)

---

## 1. Objective 🎯
Expand the design system to support a 3-tier typography hierarchy (Heading, Body, Code) and synchronize this hierarchy across the Studio templates and tuning tools.

## 2. User Stories 👤
- **As a Designer**, I want to pair a distinctive display font for my headings with a highly readable font for body text.
- **As a Developer**, I want to ensure that all data tables and code snippets use a consistent monospace font.

## 3. Technical Schema & Data Models 🔒 (Lock 2)

### 3.1 CSS Variables Mapping
| Variable | Internal Path | Fallback |
| :--- | :--- | :--- |
| `--fontFamilyHeading` | `typography.heading` | `Inter, sans-serif` |
| `--fontFamilyBody` | `typography.body` | `Inter, sans-serif` |
| `--fontFamilyCode` | `typography.code` | `IBM Plex Mono, monospace` |

### 3.2 Role Definition
```typescript
type FontRole = 'heading' | 'body' | 'code';

interface RoleConfig {
  label: string;
  variable: string;
  defaultCategory: string;
  lockCategory: boolean;
}
```

## 4. Acceptance Criteria ✅
- [ ] `FloatingLab` button displays a formatted summary string.
- [ ] `FontExplorer` has three tabs: **Heading**, **Body**, **Code**.
- [ ] Selecting "Code" tab forces the "Mono" category filter and prevents switching.
- [ ] Templates (`LandingPage`, `Dashboard`, `ProductDetail`) use the correct variables.
- [ ] "Apply" logic handles all three variables.

## 5. Implementation Strategy 🏗️
- **Phase 1: Lab Logic**: Update state management in `App.tsx` and `FloatingLab.tsx` to handle the three variables.
- **Phase 2: Explorer Refactor**: Implement the role-switcher and the conditional filtering logic in `FontExplorer.tsx`.
- **Phase 3: Template Migration**: Refactor the JSX in the three templates to bind to the new variables.

## 6. Edge Cases 🚩
- **Single Font Branding**: If a user wants the same font for all, they must select it in each tab (intended behavior for precision).
- **Broken Font Links**: Ensure the "Fallback" font (sans-serif or monospace) is always appended to the variable string.

---

**Next:** Generate S3-BUILD.
