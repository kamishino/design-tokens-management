export type FigmaExportMode = "optimized" | "full";

export type FigmaExportCategory =
  | "color"
  | "spacing"
  | "radius"
  | "opacity"
  | "typography"
  | "scale"
  | "motion"
  | "breakpoint"
  | "grid"
  | "shadow"
  | "elevation"
  | "other";

interface PrefixReasonRule {
  prefix: string;
  reason: string;
}

interface TypeReasonRule {
  type: string;
  reason: string;
}

export interface FigmaExportPolicyConfig {
  defaultMode: FigmaExportMode;
  optimizedVisibleCategories: FigmaExportCategory[];
  hiddenCategoryReasons: Record<Exclude<FigmaExportCategory, "color" | "spacing" | "radius" | "opacity" | "typography" | "scale">, string>;
  overrides: {
    includePathPrefixes: PrefixReasonRule[];
    includeTokenPrefixes: PrefixReasonRule[];
    excludePathPrefixes: PrefixReasonRule[];
    excludeTokenPrefixes: PrefixReasonRule[];
    excludeTypes: TypeReasonRule[];
  };
}

export const FIGMA_EXPORT_POLICY: FigmaExportPolicyConfig = {
  defaultMode: "optimized",
  optimizedVisibleCategories: [
    "color",
    "spacing",
    "radius",
    "opacity",
    "typography",
    "scale",
  ],
  hiddenCategoryReasons: {
    motion:
      "Motion tokens are excluded from the default Figma export because timing curves and durations do not map cleanly to Variables-first workflows.",
    breakpoint:
      "Breakpoint tokens are excluded from the default Figma export because responsive viewport thresholds are layout rules, not reusable Figma variables.",
    grid:
      "Grid and container tokens are excluded from the default Figma export because they are layout-system internals rather than reusable variable values.",
    shadow:
      "Shadow tokens are excluded from the default Figma export because this flow is optimized for Figma Variables, not composite shadow token payloads.",
    elevation:
      "Z-index and stacking tokens are excluded from the default Figma export because they are implementation-layer internals.",
    other:
      "Tokens outside the curated Figma-ready families are hidden from the default export until they have a clearer Figma-facing use.",
  },
  overrides: {
    includePathPrefixes: [],
    includeTokenPrefixes: [],
    excludePathPrefixes: [
      {
        prefix: "/tokens/global/base/animation.json",
        reason:
          "Animation tokens are excluded from the curated Figma export.",
      },
      {
        prefix: "/tokens/global/base/breakpoints.json",
        reason:
          "Breakpoint tokens are excluded from the curated Figma export.",
      },
      {
        prefix: "/tokens/global/base/grid.json",
        reason: "Grid tokens are excluded from the curated Figma export.",
      },
      {
        prefix: "/tokens/global/base/shadows.json",
        reason: "Shadow tokens are excluded from the curated Figma export.",
      },
      {
        prefix: "/tokens/global/base/z-index.json",
        reason: "Z-index tokens are excluded from the curated Figma export.",
      },
    ],
    excludeTokenPrefixes: [],
    excludeTypes: [
      {
        type: "boxShadow",
        reason: "Shadow tokens are excluded from the curated Figma export.",
      },
      {
        type: "cubicBezier",
        reason: "Motion curve tokens are excluded from the curated Figma export.",
      },
      {
        type: "duration",
        reason: "Motion duration tokens are excluded from the curated Figma export.",
      },
    ],
  },
};
