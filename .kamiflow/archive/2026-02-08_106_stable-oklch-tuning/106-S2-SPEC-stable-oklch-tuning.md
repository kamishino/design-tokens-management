# 📋 SPEC: Stable Oklch Tuning & Precision Fidelity

**ID:** 106
**Type:** SPEC
**Slug:** stable-oklch-tuning
**Status:** DRAFT
**Parent IDEA:** [106-S1-IDEA-stable-oklch-tuning.md](./106-S1-IDEA-stable-oklch-tuning.md)

---

## 1. Objective 🎯
Stabilize the color tuning state loop and implement high-precision formatting for the Oklch color model.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 State Loop Breaker
We need to distinguish between **External Prop Updates** (user picks a new token) and **Internal Derived Updates** (user moves a slider).

```typescript
const lastOutput = useRef<string>(initialColor);

// Only sync if the prop change didn't come from our own slider
if (initialColor !== lastOutput.current && initialColor !== coords.hex) {
  // Reset coordinates...
}
```

### 2.2 Precise Formatting
| Role | Format |
| :--- | :--- |
| **Oklch L** | `Math.round(l * 100) + '%'` |
| **Oklch C** | `c.toFixed(3)` |
| **Oklch H** | `h.toFixed(1)` |

## 3. Acceptance Criteria ✅
- [ ] Adjusting Oklch Lightness does not cause Chroma or Hue to change visually or numerically.
- [ ] Oklch values show correct decimal precision.
- [ ] HSL Saturation track shows a gradient from gray to the current hue.
- [ ] Oklch Chroma track shows a gradient from 0 to 0.5.

## 4. Implementation Strategy 🏗️
- **Phase 1: Hook Stabilization**: Fix the `useColorSync` logic to ignore internal feedback.
- **Phase 2: UI Precision**: Apply formatting and specific slider styling.
- **Phase 3: Validation**: Test out-of-gamut colors to ensure they don't snap back during tuning.

---

**Next:** Generate S3-BUILD.
