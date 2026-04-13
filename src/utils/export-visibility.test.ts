import { describe, expect, it } from "vitest";
import { filterExportTokens, getExportVisibility } from "./export-visibility";

describe("export visibility policy", () => {
  it("keeps curated Figma-ready color and typography tokens visible", () => {
    expect(
      getExportVisibility({
        name: "brand.accent",
        type: "color",
        sourceFile: "/tokens/clients/chinmot-design/theme.json",
      }),
    ).toMatchObject({ visible: true, category: "color" });

    expect(
      getExportVisibility({
        name: "font.family.base",
        type: "fontFamilies",
        sourceFile: "/tokens/clients/chinmot-design/typography.json",
      }),
    ).toMatchObject({ visible: true, category: "typography" });
  });

  it("filters motion and layout-system internals in optimized mode", () => {
    expect(
      getExportVisibility({
        name: "ease.standard.default",
        type: "cubicBezier",
        sourceFile: "/tokens/global/base/animation.json",
      }),
    ).toMatchObject({ visible: false, category: "motion" });

    expect(
      getExportVisibility({
        name: "breakpoint.md",
        type: "dimension",
        sourceFile: "/tokens/global/base/breakpoints.json",
      }),
    ).toMatchObject({ visible: false, category: "breakpoint" });

    expect(
      getExportVisibility({
        name: "grid.columns",
        type: "number",
        sourceFile: "/tokens/global/base/grid.json",
      }),
    ).toMatchObject({ visible: false, category: "grid" });
  });

  it("keeps excluded token families available in full mode", () => {
    expect(
      getExportVisibility(
        {
          name: "shadow.sm",
          type: "boxShadow",
          sourceFile: "/tokens/global/base/shadows.json",
        },
        "full",
      ),
    ).toMatchObject({ visible: true, category: "shadow" });
  });

  it("summarizes filtered tokens by category and reason", () => {
    const result = filterExportTokens(
      [
        {
          name: "brand.accent",
          type: "color",
          sourceFile: "/tokens/clients/chinmot-design/theme.json",
        },
        {
          name: "ease.standard.default",
          type: "cubicBezier",
          sourceFile: "/tokens/global/base/animation.json",
        },
        {
          name: "shadow.sm",
          type: "boxShadow",
          sourceFile: "/tokens/global/base/shadows.json",
        },
      ],
      "optimized",
    );

    expect(result.summary.visibleCount).toBe(1);
    expect(result.summary.hiddenCount).toBe(2);
    expect(result.summary.hiddenByCategory.map((entry) => entry.category)).toEqual(
      ["motion", "shadow"],
    );
  });
});
