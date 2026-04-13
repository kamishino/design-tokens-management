# Bridge: Oklch Color Harmony Engine

**Objective:** Implement Task 107 - Color Harmony Engine.

**Instructions:**
1. Implement a generative harmony system in `StudioColorPicker.tsx` using Oklch space.
2. Add a `LuDice5` FAB on the color preview to open the Harmony Lab.
3. Support methods: Complementary, Analogous, Triadic, Tetradic, Split Comp., Square, Double Split, Clash, Monochromatic, Random.
4. Implement "Vibrant" mode with random L/C variance.
5. Provide clickable swatches to apply the color.

**Files:**
- `src/components/playground/panels/StudioColorPicker.tsx`

**Math Specs:**
- Clash: h + 90
- Double Split: h+30, h+150, h+210, h+330
- Ensure all hues are `(h + 360) % 360`.
