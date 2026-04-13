import { describe, expect, it } from "vitest";
import { getTokensStudioBundle, getTokensStudioSets } from "./tokens-studio-sets";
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
  references:
    typeof value === "string" && value.startsWith("{")
      ? [value.slice(1, -1)]
      : [],
  dependents: [],
  type,
  cssVariable: `--${name.replace(/\./g, "-")}`,
  jsPath: `tokens.${name}`,
  sourceFile,
});

describe("getTokensStudioSets", () => {
  const chinmotTokens = [
    makeToken("color.neutral.50", "/tokens/global/base/colors.json", "#f4f4f4"),
    makeToken("scale.phi", "/tokens/global/base/scale.json", "1.618", "number"),
    makeToken(
      "font.size.scale.0",
      "/tokens/global/generated/typography-scale.json",
      "16px",
      "fontSizes",
    ),
    makeToken(
      "bg.canvas",
      "/tokens/global/alias/colors.json",
      "{color.neutral.50}",
    ),
    makeToken(
      "color.iris.500",
      "/tokens/clients/chinmot-design/colors.json",
      "#88acff",
    ),
    makeToken(
      "brand.accent",
      "/tokens/clients/chinmot-design/theme.json",
      "{color.iris.500}",
    ),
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
    makeToken(
      "ease.standard.default",
      "/tokens/global/base/animation.json",
      "cubic-bezier(0.25, 0.1, 0.25, 1)",
      "cubicBezier",
    ),
    makeToken(
      "shadow.sm",
      "/tokens/global/base/shadows.json",
      "0 1px 2px 0 rgba(0,0,0,0.05)",
      "boxShadow",
    ),
  ];

  it("orders detailed Chinmot token sets for Tokens Studio layering", () => {
    const sets = getTokensStudioSets(
      chinmotTokens,
      "chinmot-design/website",
      "detailed",
    );

    expect(sets.map((set) => [set.name, set.status])).toEqual([
      ["global/alias/colors", "source"],
      ["global/base/animation", "source"],
      ["global/base/colors", "source"],
      ["global/base/scale", "source"],
      ["global/base/shadows", "source"],
      ["global/generated/typography-scale", "source"],
      ["clients/chinmot-design/colors", "source"],
      ["clients/chinmot-design/theme", "enabled"],
      ["clients/chinmot-design/typography", "enabled"],
      ["clients/chinmot-design/projects/website/colors", "enabled"],
    ]);
  });

  it("creates four simplified designer-facing token sets", () => {
    const sets = getTokensStudioSets(
      chinmotTokens,
      "chinmot-design/website",
      "simple",
    );

    expect(sets.map((set) => [set.name, set.status])).toEqual([
      ["core/primitives", "source"],
      ["core/semantic", "source"],
      ["brand/chinmot-design", "enabled"],
      ["project/website", "enabled"],
    ]);
    expect(sets.some((set) => set.json.includes('"ease"'))).toBe(
      false,
    );
    expect(sets.some((set) => set.json.includes('"shadow"'))).toBe(false);
    expect(sets.some((set) => set.json.includes('"scale"'))).toBe(true);
  });

  it("preserves raw references instead of flattening them", () => {
    const sets = getTokensStudioSets(
      chinmotTokens,
      "chinmot-design/website",
      "simple",
    );
    const websiteSet = sets.find((set) => set.name === "project/website");

    expect(websiteSet?.json).toContain('"$value": "{color.iris.500}"');
  });

  it("limits global simple exports to core token sets only", () => {
    const sets = getTokensStudioSets(chinmotTokens, "global", "simple");

    expect(sets.map((set) => set.name)).toEqual([
      "core/primitives",
      "core/semantic",
    ]);
  });

  it("builds one simple Tokens Studio file with the expected set keys", () => {
    const bundle = getTokensStudioBundle(
      chinmotTokens,
      "chinmot-design/website",
      "simple",
    );
    const parsed = JSON.parse(bundle.json) as Record<string, unknown>;

    expect(bundle.downloadName).toBe(
      "tokens-studio--chinmot-design--website--simple.json",
    );
    expect(Object.keys(parsed)).toEqual([
      "core/primitives",
      "core/semantic",
      "brand/chinmot-design",
      "project/website",
    ]);
  });

  it("builds one detailed Tokens Studio file with one key per authored set", () => {
    const bundle = getTokensStudioBundle(
      chinmotTokens,
      "chinmot-design/website",
      "detailed",
    );
    const parsed = JSON.parse(bundle.json) as Record<string, unknown>;

    expect(Object.keys(parsed)).toEqual([
      "global/alias/colors",
      "global/base/animation",
      "global/base/colors",
      "global/base/scale",
      "global/base/shadows",
      "global/generated/typography-scale",
      "clients/chinmot-design/colors",
      "clients/chinmot-design/theme",
      "clients/chinmot-design/typography",
      "clients/chinmot-design/projects/website/colors",
    ]);
  });

  it("preserves raw references in the combined export", () => {
    const bundle = getTokensStudioBundle(
      chinmotTokens,
      "chinmot-design/website",
      "simple",
    );

    expect(bundle.json).toContain('"$value": "{color.iris.500}"');
  });

  it("limits global combined exports to global token sets only", () => {
    const bundle = getTokensStudioBundle(chinmotTokens, "global", "simple");
    const parsed = JSON.parse(bundle.json) as Record<string, unknown>;

    expect(Object.keys(parsed)).toEqual([
      "core/primitives",
      "core/semantic",
    ]);
  });
});
