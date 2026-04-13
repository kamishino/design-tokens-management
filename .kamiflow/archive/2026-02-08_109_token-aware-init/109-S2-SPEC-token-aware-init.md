# 📋 SPEC: Token-Aware Lab Initialization

**ID:** 109
**Type:** SPEC
**Slug:** token-aware-init
**Status:** DRAFT
**Parent IDEA:** [109-S1-IDEA-token-aware-init.md](./109-S1-IDEA-token-aware-init.md)

---

## 1. Objective 🎯
Synchronize the Floating Lab's initial state with the project's Token Graph to prevent empty/black states on first load.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Variable-to-Token Mapping
| CSS Variable | Token Path (Key) |
| :--- | :--- |
| `--brandPrimary` | `brand.primary` |
| `--brandSecondary` | `brand.secondary` |
| `--brandAccent` | `brand.accent` |
| `--textPrimary` | `text.primary` |
| `--bgCanvas` | `bg.canvas` |
| `--fontFamilyHeading` | `font.family.base` (Fallback) |
| `--fontFamilyBody` | `font.family.base` (Fallback) |
| `--fontFamilyCode` | `font.family.mono` (Fallback) |
| `--typographyConfigScaleRatio` | `typography.config.scale-ratio` |

### 2.2 Resolution Logic
```typescript
const getValue = (cssVar: string, tokenPath: string, fallback: any) => {
  return overrides[cssVar] ?? prioritizedMap.get(tokenPath)?.resolvedValue ?? fallback;
}
```

## 3. Acceptance Criteria ✅
- [ ] `FloatingLab` receives `projectPath`.
- [ ] Color swatches load the "Winning" token value (Project > Client > Global).
- [ ] Typography ratio loads the project's default scale.
- [ ] Font button shows the actual primary family from the graph.

## 4. Implementation Details 🏗️

### 4.1 Prioritized Map Calculation
Inside `FloatingLab.tsx`:
```typescript
const prioritizedMap = useMemo(() => {
  if (!projectPath || !globalTokens.length) return new Map();
  return getPrioritizedTokenMap(globalTokens, projectPath);
}, [projectPath, globalTokens]);
```

---

**Next:** Generate S3-BUILD.
