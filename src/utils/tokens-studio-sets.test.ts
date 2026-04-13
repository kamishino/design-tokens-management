import { describe, expect, it } from "vitest";
import { getTokensStudioSets } from "./tokens-studio-sets";
import type { TokenDoc } from "./token-parser";

const makeToken = (
  name: string,
  sourceFile: string,
  value: string,
  type = "color",
): TokenDoc => ({
  id: `${sourceFile}:${name}`,
  name,
  path: name.split("."),
  value,
  references: typeof value === "string" && value.startsWith("{")
    ? [value.slice(1, -1)]
    : [],
  dependents: [],
  type,
  cssVariable: `--${name.replace(/\./g, "-")}`,
  jsPath: `tokens.${name}`,
  sourceFile,
});

describe("getTokensStudioSets", () => {
  it("orders Chinmot token sets for Tokens Studio layering", () => {
    const tokens = [
      makeToken("bg.canvas", "/tokens/global/alias/colors.json", "{color.neutral.50}"),
      makeToken("font.size.scale.0", "/tokens/global/generated/typography-scale.json", "16px", "fontSizes"),
      makeToken("color.iris.500", "/tokens/clients/chinmot-design/colors.json", "#88acff"),
      makeToken("brand.accent", "/tokens/clients/chinmot-design/theme.json", "{color.iris.500}"),
      makeToken(
        "font.family.base",
        "/tokens/clients/chinmot-design/typography.json",
        "Manrope, sans-serif",
        "fontFamilies",
      ),
      makeToken(
        "brand.primary",
        "/tokens/clients/chinmot-design/projects/website/colors.json",
        "{color.iris.500}",
      ),
    ];

    const sets = getTokensStudioSets(tokens, "chinmot-design/website");

    expect(
      sets.map((set) => [set.name, set.status]),
    ).toEqual([
      ["global/alias/colors", "source"],
      ["global/generated/typography-scale", "source"],
      ["clients/chinmot-design/colors", "source"],
      ["clients/chinmot-design/theme", "enabled"],
      ["clients/chinmot-design/typography", "enabled"],
      ["clients/chinmot-design/projects/website/colors", "enabled"],
    ]);
  });

  it("preserves raw references instead of flattening them", () => {
    const tokens = [
      makeToken("color.iris.500", "/tokens/clients/chinmot-design/colors.json", "#88acff"),
      makeToken(
        "brand.primary",
        "/tokens/clients/chinmot-design/projects/website/colors.json",
        "{color.iris.500}",
      ),
    ];

    const sets = getTokensStudioSets(tokens, "chinmot-design/website");
    const websiteSet = sets.find(
      (set) => set.name === "clients/chinmot-design/projects/website/colors",
    );

    expect(websiteSet?.json).toContain('"$value": "{color.iris.500}"');
  });

  it("limits global exports to global token sets only", () => {
    const tokens = [
      makeToken("bg.canvas", "/tokens/global/alias/colors.json", "{color.neutral.50}"),
      makeToken("color.iris.500", "/tokens/clients/chinmot-design/colors.json", "#88acff"),
    ];

    const sets = getTokensStudioSets(tokens, "global");

    expect(sets.map((set) => set.name)).toEqual(["global/alias/colors"]);
  });
});
