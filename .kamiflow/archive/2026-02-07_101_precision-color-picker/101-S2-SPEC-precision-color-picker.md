# 📋 SPEC: Precision Color Picker (Pro Lab)

**ID:** 101
**Type:** SPEC
**Slug:** precision-color-picker
**Status:** DRAFT
**Parent IDEA:** [101-S1-IDEA-precision-color-picker.md](./101-S1-IDEA-precision-color-picker.md)

---

## 1. Objective 🎯
Redesign `StudioColorPicker.tsx` to prioritize manual precision controls over automated suggestions.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 State Management
- **Hook:** `useColorSync` provides `coords`.
- **Syncing:** Any change in one model (HEX, HSL, Oklch) must propagate to others via `updateFromX` functions.

### 2.2 Control Mapping
| Control | Component | Range | Sync Fn |
| :--- | :--- | :--- | :--- |
| **HEX** | `Input` | 7 chars (`#XXXXXX`) | `updateFromHex` |
| **HSL H** | `Slider` | 0-360 | `updateFromHSL` |
| **HSL S** | `Slider` | 0-100 | `updateFromHSL` |
| **HSL L** | `Slider` | 0-100 | `updateFromHSL` |
| **Oklch L**| `Slider` | 0-1 (step 0.01) | `updateFromOklch` |
| **Oklch C**| `Slider` | 0-0.3 (step 0.01)| `updateFromOklch` |
| **Oklch H**| `Slider` | 0-360 | `updateFromOklch` |

## 3. Acceptance Criteria ✅
- [ ] Header shows editable HEX input with real-time update.
- [ ] 3 Tabs: **HSL**, **Oklch**, **Swatches**.
- [ ] HSL sliders update color live.
- [ ] Oklch sliders update color live.
- [ ] No mention of "Smart Suggestions" or "Color Worker".

## 4. Implementation Details 🏗️

### 4.1 HEX Validation
```typescript
const handleHexInput = (val: string) => {
  let hex = val.startsWith('#') ? val : `#${val}`;
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
    updateFromHex(hex);
    onChange(hex);
  }
};
```

### 4.2 Slider Gradients (Styling)
- **Hue:** `linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)`
- **Lightness:** `linear-gradient(to right, #000, #fff)`

## 5. Edge Cases 🚩
- **Out of Gamut:** OKLCH can produce colors outside sRGB. The `isOutofGamut` utility should still provide feedback.
- **Lowercase HEX:** Always normalize to uppercase for display consistency.

---

**Next:** Generate S3-BUILD.
