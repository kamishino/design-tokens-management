import type { TokenDoc } from "./token-parser";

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

interface TargetScope {
  clientRoot: string;
  clientId?: string;
  projectRoot?: string;
  projectId?: string;
}

function normalizeSourceFile(path: string): string {
  return path.replace(/\\/g, "/");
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

function resolveTargetScope(targetPath: string): TargetScope | null {
  if (!targetPath || targetPath === "global") {
    return null;
  }

  const normalizedTarget = normalizeSourceFile(targetPath).replace(/\/+$/, "");

  if (normalizedTarget.startsWith("/tokens/clients/")) {
    const projectMatch = normalizedTarget.match(
      /^\/tokens\/clients\/([^/]+)\/projects\/([^/]+)/,
    );
    if (projectMatch) {
      const [, clientId, projectId] = projectMatch;
      return {
        clientRoot: `/tokens/clients/${clientId}/`,
        clientId,
        projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
        projectId,
      };
    }

    const clientMatch = normalizedTarget.match(/^\/tokens\/clients\/([^/]+)/);
    if (clientMatch) {
      const [, clientId] = clientMatch;
      return {
        clientRoot: `/tokens/clients/${clientId}/`,
        clientId,
      };
    }
  }

  const builtCssMatch = normalizedTarget.match(
    /^\/tokens\/([^/]+)\/([^/]+)\/variables\.css$/,
  );
  if (builtCssMatch) {
    const [, clientId, projectId] = builtCssMatch;
    return {
      clientRoot: `/tokens/clients/${clientId}/`,
      clientId,
      projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
      projectId,
    };
  }

  const projectKeyMatch = normalizedTarget.match(/^([^/]+)\/([^/]+)$/);
  if (projectKeyMatch) {
    const [, clientId, projectId] = projectKeyMatch;
    return {
      clientRoot: `/tokens/clients/${clientId}/`,
      clientId,
      projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
      projectId,
    };
  }

  return null;
}

function isEligibleSourceFile(path: string): boolean {
  return path.startsWith("/tokens/global/") || path.startsWith("/tokens/clients/");
}

function includesTargetSource(sourceFile: string, targetScope: TargetScope | null): boolean {
  if (!targetScope) {
    return sourceFile.startsWith("/tokens/global/");
  }

  if (sourceFile.startsWith("/tokens/global/")) {
    return true;
  }

  return sourceFile.startsWith(targetScope.clientRoot);
}

function getSetStatus(sourceFile: string, targetScope: TargetScope | null): TokensStudioSetStatus {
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
  targetScope: TargetScope | null,
): number {
  if (sourceFile.startsWith("/tokens/global/")) {
    return 1;
  }

  if (status === "source") {
    return 2;
  }

  if (targetScope?.projectRoot && sourceFile.startsWith(targetScope.projectRoot)) {
    return 4;
  }

  return 3;
}

export function getTokenSetName(sourceFile: string): string {
  return normalizeSourceFile(sourceFile)
    .replace(/^\/tokens\//, "")
    .replace(/\.json$/, "");
}

export function getTokenSetDownloadName(setName: string): string {
  return `tokens-studio--${setName.replace(/\//g, "--")}.json`;
}

function getBundleTargetName(
  targetPath: string,
  targetScope: TargetScope | null,
): string {
  if (!targetPath || targetPath === "global") {
    return "global";
  }

  if (targetScope?.clientId && targetScope.projectId) {
    return `${targetScope.clientId}--${targetScope.projectId}`;
  }

  if (targetScope?.clientId) {
    return targetScope.clientId;
  }

  return normalizeSourceFile(targetPath)
    .replace(/^\/+/, "")
    .replace(/\/+/g, "--")
    .replace(/[^a-zA-Z0-9_-]/g, "-");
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

function getDetailedTokenSets(tokens: TokenDoc[], targetScope: TargetScope | null): TokensStudioSet[] {
  const grouped = new Map<string, TokenDoc[]>();

  tokens.forEach((token) => {
    const sourceFile = normalizeSourceFile(token.sourceFile);
    if (!isEligibleSourceFile(sourceFile) || !includesTargetSource(sourceFile, targetScope)) {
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

function getSimpleTokenSets(tokens: TokenDoc[], targetScope: TargetScope | null): TokensStudioSet[] {
  const filtered = tokens
    .map((token) => ({ ...token, sourceFile: normalizeSourceFile(token.sourceFile) }))
    .filter(
      (token) =>
        isEligibleSourceFile(token.sourceFile) &&
        includesTargetSource(token.sourceFile, targetScope),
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
  const targetScope = resolveTargetScope(targetPath);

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
  const targetScope = resolveTargetScope(targetPath);
  const sets = getTokensStudioSets(tokens, targetPath, profile);
  const bundle = sets.reduce<Record<string, unknown>>((result, set) => {
    result[set.name] = JSON.parse(set.json) as Record<string, unknown>;
    return result;
  }, {});

  return {
    downloadName: `tokens-studio--${getBundleTargetName(
      targetPath,
      targetScope,
    )}--${profile}.json`,
    json: JSON.stringify(bundle, null, 2),
    setNames: sets.map((set) => set.name),
  };
}
