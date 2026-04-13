import {
  FIGMA_EXPORT_POLICY,
  type FigmaExportCategory,
  type FigmaExportMode,
} from "../config/figma-export-policy";
import { normalizeExportSourceFile } from "./export-targeting";

export interface ExportTokenLike {
  name: string;
  type: string;
  sourceFile: string;
}

export interface HiddenExportToken<T extends ExportTokenLike> {
  token: T;
  category: FigmaExportCategory;
  reason: string;
}

export interface ExportVisibilityCategorySummary {
  category: FigmaExportCategory;
  count: number;
  reason: string;
}

export interface ExportVisibilitySummary {
  totalCount: number;
  visibleCount: number;
  hiddenCount: number;
  hiddenByCategory: ExportVisibilityCategorySummary[];
}

export interface ExportVisibilityResult<T extends ExportTokenLike> {
  visible: T[];
  hidden: HiddenExportToken<T>[];
  summary: ExportVisibilitySummary;
}

function getHiddenCategoryReason(category: FigmaExportCategory): string {
  switch (category) {
    case "motion":
    case "breakpoint":
    case "grid":
    case "shadow":
    case "elevation":
    case "other":
      return FIGMA_EXPORT_POLICY.hiddenCategoryReasons[category];
    default:
      return FIGMA_EXPORT_POLICY.hiddenCategoryReasons.other;
  }
}

function matchesPrefix(
  value: string,
  rules: Array<{ prefix: string; reason: string }>,
): { prefix: string; reason: string } | null {
  return rules.find((rule) => value.startsWith(rule.prefix)) ?? null;
}

function getTokenCategory(token: ExportTokenLike): FigmaExportCategory {
  const sourceFile = normalizeExportSourceFile(token.sourceFile);
  const name = token.name;
  const tokenType = token.type;

  if (
    sourceFile.endsWith("/animation.json") ||
    tokenType === "duration" ||
    tokenType === "cubicBezier"
  ) {
    return "motion";
  }

  if (
    sourceFile.endsWith("/breakpoints.json") ||
    name.startsWith("breakpoint.")
  ) {
    return "breakpoint";
  }

  if (sourceFile.endsWith("/grid.json") || name.startsWith("grid.")) {
    return "grid";
  }

  if (
    sourceFile.endsWith("/shadows.json") ||
    tokenType === "boxShadow" ||
    name.startsWith("shadow.")
  ) {
    return "shadow";
  }

  if (sourceFile.endsWith("/z-index.json") || name.startsWith("zIndex.")) {
    return "elevation";
  }

  if (sourceFile.endsWith("/scale.json") || name.startsWith("scale.")) {
    return "scale";
  }

  if (sourceFile.endsWith("/spacing.json") || name.startsWith("spacing.")) {
    return "spacing";
  }

  if (
    sourceFile.endsWith("/radius.json") ||
    tokenType === "borderRadius" ||
    name.startsWith("radius.")
  ) {
    return "radius";
  }

  if (sourceFile.endsWith("/opacity.json") || name.startsWith("opacity.")) {
    return "opacity";
  }

  if (
    tokenType === "fontFamilies" ||
    tokenType === "fontWeights" ||
    tokenType === "lineHeights" ||
    tokenType === "fontSizes" ||
    sourceFile.includes("/typography") ||
    name.startsWith("font.")
  ) {
    return "typography";
  }

  if (
    tokenType === "color" ||
    name.startsWith("color.") ||
    name.startsWith("bg.") ||
    name.startsWith("text.") ||
    name.startsWith("border.") ||
    name.startsWith("action.") ||
    name.startsWith("brand.")
  ) {
    return "color";
  }

  return "other";
}

export function getExportVisibility<T extends ExportTokenLike>(
  token: T,
  mode: FigmaExportMode = FIGMA_EXPORT_POLICY.defaultMode,
): { visible: boolean; category: FigmaExportCategory; reason?: string } {
  const normalized = {
    ...token,
    sourceFile: normalizeExportSourceFile(token.sourceFile),
  };
  const category = getTokenCategory(normalized);

  if (mode === "full") {
    return { visible: true, category };
  }

  const includePathRule = matchesPrefix(
    normalized.sourceFile,
    FIGMA_EXPORT_POLICY.overrides.includePathPrefixes,
  );
  if (includePathRule) {
    return { visible: true, category };
  }

  const includeTokenRule = matchesPrefix(
    normalized.name,
    FIGMA_EXPORT_POLICY.overrides.includeTokenPrefixes,
  );
  if (includeTokenRule) {
    return { visible: true, category };
  }

  const excludePathRule = matchesPrefix(
    normalized.sourceFile,
    FIGMA_EXPORT_POLICY.overrides.excludePathPrefixes,
  );
  if (excludePathRule) {
    return {
      visible: false,
      category,
      reason: excludePathRule.reason,
    };
  }

  const excludeTokenRule = matchesPrefix(
    normalized.name,
    FIGMA_EXPORT_POLICY.overrides.excludeTokenPrefixes,
  );
  if (excludeTokenRule) {
    return {
      visible: false,
      category,
      reason: excludeTokenRule.reason,
    };
  }

  const excludeTypeRule =
    FIGMA_EXPORT_POLICY.overrides.excludeTypes.find(
      (rule) => rule.type === normalized.type,
    ) ?? null;
  if (excludeTypeRule) {
    return {
      visible: false,
      category,
      reason: excludeTypeRule.reason,
    };
  }

  if (FIGMA_EXPORT_POLICY.optimizedVisibleCategories.includes(category)) {
    return { visible: true, category };
  }

  return {
    visible: false,
    category,
    reason: getHiddenCategoryReason(category),
  };
}

export function filterExportTokens<T extends ExportTokenLike>(
  tokens: T[],
  mode: FigmaExportMode = FIGMA_EXPORT_POLICY.defaultMode,
): ExportVisibilityResult<T> {
  const visible: T[] = [];
  const hidden: HiddenExportToken<T>[] = [];

  tokens.forEach((token) => {
    const result = getExportVisibility(token, mode);
    if (result.visible) {
      visible.push(token);
      return;
    }

    hidden.push({
      token,
      category: result.category,
      reason: result.reason ?? getHiddenCategoryReason(result.category),
    });
  });

  const hiddenCounts = hidden.reduce<
    Map<FigmaExportCategory, { count: number; reason: string }>
  >((acc, entry) => {
    const existing = acc.get(entry.category);
    if (existing) {
      existing.count += 1;
      return acc;
    }

    acc.set(entry.category, {
      count: 1,
      reason: entry.reason,
    });
    return acc;
  }, new Map());

  return {
    visible,
    hidden,
    summary: {
      totalCount: tokens.length,
      visibleCount: visible.length,
      hiddenCount: hidden.length,
      hiddenByCategory: Array.from(hiddenCounts.entries())
        .map(([category, value]) => ({
          category,
          count: value.count,
          reason: value.reason,
        }))
        .sort((a, b) => b.count - a.count),
    },
  };
}
