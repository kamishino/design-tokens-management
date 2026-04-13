# 📋 SPEC: Oklch Color Harmony Engine

**ID:** 107
**Type:** SPEC
**Slug:** oklch-harmony-engine
**Status:** DRAFT
**Parent IDEA:** [107-S1-IDEA-oklch-harmony-engine.md](./107-S1-IDEA-oklch-harmony-engine.md)

---

## 1. Objective 🎯
Build a generative color harmony system within the `StudioColorPicker` that operates in OKLCH space and supports randomized variance.

## 2. Technical Schema & Data Models 🔒 (Lock 2)

### 2.1 Harmony Methods (Rotations)
| Method | Offsets (Hue) |
| :--- | :--- |
| **Complementary** | +180 |
| **Analogous** | -30, +30 |
| **Triadic** | +120, +240 |
| **Tetradic** | +60, +180, +240 |
| **Split Comp.** | +150, +210 |
| **Square** | +90, +180, +270 |
| **Double Split** | +30, +150, +210, +330 |
| **Clash** | +90 |
| **Monochromatic**| Same H, L +/- 0.2, C +/- 0.1 |
| **Random** | Random H, L, C |

### 2.2 Randomized Variance (Vibrant Mode)
- **Lightness (L):** `+ (Math.random() - 0.5) * 0.1` (Range +/- 0.05)
- **Chroma (C):** `+ (Math.random() - 0.5) * 0.05` (Range +/- 0.025)

## 3. Acceptance Criteria ✅
- [ ] Dice icon is visible on the color preview.
- [ ] Popover displays all methods as clickable options.
- [ ] Generated swatches are high-fidelity (border, name, hex).
- [ ] Swatches are rendered using `oklchToHex` to ensure gamut clamping is handled by the utility.

## 4. Implementation Details 🏗️

### 4.1 UI Layout (Popover)
- **Header:** Method Selector (Grid of 2 columns).
- **Control:** "Vibrant Generation" Switch.
- **Results:** "Suggested Palette" (Horizontal stack of swatches).

## 5. Edge Cases 🚩
- **Hue Wrap:** Always use `(h + offset) % 360` and ensure negative results are handled: `(h + 360) % 360`.
- **Out of Gamut:** Some rotations might result in unrenderable colors. The `oklchToHex` utility will clamp them automatically.

---

**Next:** Generate S3-BUILD.
