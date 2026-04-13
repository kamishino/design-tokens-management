import type { TokenDoc } from "./token-parser";
import { filterExportTokens } from "./export-visibility";
import {
  getExportTargetSlug,
  getExportTargetSourceBucket,
  includesExportTargetSource,
  normalizeExportSourceFile,
  resolveExportTargetScope,
  type ExportTargetScope,
} from "./export-targeting";

export type TokensStudioSetStatus = "source" | "enabled";
export type TokensStudioExportProfile = "simple" | "detailed";

export interface TokensStudioSet {
  name: string;
  status: TokensStudioSetStatus;
  order: number;
  downloadName: string;
  json: string;
  description?: string;
  sourceFile?: string;
  sourceFiles: string[];
}

export interface TokensStudioBundle {
  downloadName: string;
  json: string;
  setNames: string[];
}

function buildTokenTree(tokens: TokenDoc[]): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  tokens.forEach((token) => {
    let current: Record<string, unknown> = result;

    token.path.forEach((part, index) => {
      if (index === token.path.length - 1) {
        current[part] = {
          $value: token.value,
          $type: token.type,
          ...(token.description ? { $description: token.description } : {}),
        };
        return;
      }

      if (!current[part] || typeof current[part] !== "object") {
        current[part] = {};
      }

      current = current[part] as Record<string, unknown>;
    });
  });

  return result;
}

function isEligibleSourceFile(path: string): boolean {
  return path.startsWith("/tokens/global/") || path.startsWith("/tokens/clients/");
}

function getSetStatus(sourceFile: string, targetScope: ExportTargetScope | null): TokensStudioSetStatus {
  if (sourceFile.startsWith("/tokens/global/")) {
    return "source";
  }

  if (!targetScope) {
    return "enabled";
  }

  const clientPalettePath = `${targetScope.clientRoot}colors.json`;
  if (sourceFile === clientPalettePath) {
    return "source";
  }

  return "enabled";
}

function getSortBucket(
  sourceFile: string,
  status: TokensStudioSetStatus,
  targetScope: ExportTargetScope | null,
): number {
  if (sourceFile.startsWith("/tokens/global/")) {
    return 1;
  }

  if (status === "source") {
    return 2;
  }

  return getExportTargetSourceBucket(sourceFile, targetScope) + 1;
}

export function getTokenSetName(sourceFile: string): string {
  return normalizeExportSourceFile(sourceFile)
    .replace(/^\/tokens\//, "")
    .replace(/\.json$/, "");
}

export function getTokenSetDownloadName(setName: string): string {
  return `tokens-studio--${setName.replace(/\//g, "--")}.json`;
}

function toSet(
  name: string,
  status: TokensStudioSetStatus,
  order: number,
  sourceFiles: string[],
  tokens: TokenDoc[],
  description?: string,
): TokensStudioSet {
  return {
    name,
    status,
    order,
    downloadName: getTokenSetDownloadName(name),
    json: JSON.stringify(buildTokenTree(tokens), null, 2),
    description,
    sourceFile: sourceFiles.length === 1 ? sourceFiles[0] : undefined,
    sourceFiles: [...sourceFiles].sort((a, b) => a.localeCompare(b)),
  };
}

function getDetailedTokenSets(
  tokens: TokenDoc[],
  targetScope: ExportTargetScope | null,
): TokensStudioSet[] {
  const grouped = new Map<string, TokenDoc[]>();

  tokens.forEach((token) => {
    const sourceFile = normalizeExportSourceFile(token.sourceFile);
    if (!isEligibleSourceFile(sourceFile) || !includesExportTargetSource(sourceFile, targetScope)) {
      return;
    }

    const existing = grouped.get(sourceFile) ?? [];
    existing.push({ ...token, sourceFile });
    grouped.set(sourceFile, existing);
  });

  return Array.from(grouped.entries())
    .map(([sourceFile, docs]) => {
      const status = getSetStatus(sourceFile, targetScope);
      return {
        sourceFile,
        name: getTokenSetName(sourceFile),
        status,
        bucket: getSortBucket(sourceFile, status, targetScope),
        tokens: docs,
      };
    })
    .sort((a, b) => {
      if (a.bucket !== b.bucket) {
        return a.bucket - b.bucket;
      }
      return a.name.localeCompare(b.name);
    })
    .map((entry, index) =>
      toSet(entry.name, entry.status, index + 1, [entry.sourceFile], entry.tokens),
    );
}

function isGlobalSemanticFile(sourceFile: string): boolean {
  return sourceFile.startsWith("/tokens/global/alias/");
}

function isGlobalPrimitiveFile(sourceFile: string): boolean {
  return (
    sourceFile.startsWith("/tokens/global/base/") ||
    sourceFile.startsWith("/tokens/global/generated/")
  );
}

function getSimpleTokenSets(
  tokens: TokenDoc[],
  targetScope: ExportTargetScope | null,
): TokensStudioSet[] {
  const visibleTokens = filterExportTokens(
    tokens.map((token) => ({
      ...token,
      sourceFile: normalizeExportSourceFile(token.sourceFile),
    })),
    "optimized",
  ).visible;

  const filtered = visibleTokens
    .filter(
      (token) =>
        isEligibleSourceFile(token.sourceFile) &&
        includesExportTargetSource(token.sourceFile, targetScope),
    );

  const primitives = filtered.filter((token) => isGlobalPrimitiveFile(token.sourceFile));
  const semantic = filtered.filter((token) => isGlobalSemanticFile(token.sourceFile));

  const sets: TokensStudioSet[] = [];

  if (primitives.length > 0) {
    sets.push(
      toSet(
        "core/primitives",
        "source",
        sets.length + 1,
        Array.from(new Set(primitives.map((token) => token.sourceFile))),
        primitives,
        "Reference primitives for colors, spacing, scale, typography foundations, and other low-level tokens.",
      ),
    );
  }

  if (semantic.length > 0) {
    sets.push(
      toSet(
        "core/semantic",
        "source",
        sets.length + 1,
        Array.from(new Set(semantic.map((token) => token.sourceFile))),
        semantic,
        "Shared semantic aliases for UI surfaces, content, actions, and global typography behavior.",
      ),
    );
  }

  if (targetScope?.clientRoot && targetScope.clientId) {
    const brandTokens = filtered.filter(
      (token) =>
        token.sourceFile.startsWith(targetScope.clientRoot) &&
        !token.sourceFile.startsWith(targetScope.projectRoot ?? "__no_project__"),
    );

    if (brandTokens.length > 0) {
      sets.push(
        toSet(
          `brand/${targetScope.clientId}`,
          "enabled",
          sets.length + 1,
          Array.from(new Set(brandTokens.map((token) => token.sourceFile))),
          brandTokens,
          "Brand-level palette, semantic accents, and typography overrides for the selected client.",
        ),
      );
    }

    if (targetScope.projectRoot && targetScope.projectId) {
      const projectTokens = filtered.filter((token) =>
        token.sourceFile.startsWith(targetScope.projectRoot!),
      );

      if (projectTokens.length > 0) {
        sets.push(
          toSet(
            `project/${targetScope.projectId}`,
            "enabled",
            sets.length + 1,
            Array.from(new Set(projectTokens.map((token) => token.sourceFile))),
            projectTokens,
            "Project-specific overrides that should stay last so they win over brand defaults.",
          ),
        );
      }
    }
  }

  return sets;
}

export function getTokensStudioSets(
  tokens: TokenDoc[],
  targetPath: string,
  profile: TokensStudioExportProfile = "detailed",
): TokensStudioSet[] {
  const targetScope = resolveExportTargetScope(targetPath);

  if (profile === "simple") {
    return getSimpleTokenSets(tokens, targetScope);
  }

  return getDetailedTokenSets(tokens, targetScope);
}

export function getTokensStudioBundle(
  tokens: TokenDoc[],
  targetPath: string,
  profile: TokensStudioExportProfile = "detailed",
): TokensStudioBundle {
  const sets = getTokensStudioSets(tokens, targetPath, profile);
  const bundle = sets.reduce<Record<string, unknown>>((result, set) => {
    result[set.name] = JSON.parse(set.json) as Record<string, unknown>;
    return result;
  }, {});

  return {
    downloadName: `tokens-studio--${getExportTargetSlug(targetPath)}--${profile}.json`,
    json: JSON.stringify(bundle, null, 2),
    setNames: sets.map((set) => set.name),
  };
}
