import type { TokenDoc } from "./token-parser";

export type TokensStudioSetStatus = "source" | "enabled";

export interface TokensStudioSet {
  name: string;
  sourceFile: string;
  status: TokensStudioSetStatus;
  order: number;
  downloadName: string;
  json: string;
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

function resolveTargetScope(targetPath: string):
  | { clientRoot: string; projectRoot?: string }
  | null {
  if (!targetPath) {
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
        projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
      };
    }

    const clientMatch = normalizedTarget.match(/^\/tokens\/clients\/([^/]+)/);
    if (clientMatch) {
      const [, clientId] = clientMatch;
      return {
        clientRoot: `/tokens/clients/${clientId}/`,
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
      projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
    };
  }

  const projectKeyMatch = normalizedTarget.match(/^([^/]+)\/([^/]+)$/);
  if (projectKeyMatch) {
    const [, clientId, projectId] = projectKeyMatch;
    return {
      clientRoot: `/tokens/clients/${clientId}/`,
      projectRoot: `/tokens/clients/${clientId}/projects/${projectId}/`,
    };
  }

  return null;
}

function isEligibleSourceFile(path: string): boolean {
  return path.startsWith("/tokens/global/") || path.startsWith("/tokens/clients/");
}

function includesTargetSource(
  sourceFile: string,
  targetScope: ReturnType<typeof resolveTargetScope>,
): boolean {
  if (!targetScope) {
    return sourceFile.startsWith("/tokens/global/");
  }

  if (sourceFile.startsWith("/tokens/global/")) {
    return true;
  }

  return sourceFile.startsWith(targetScope.clientRoot);
}

function getSetStatus(
  sourceFile: string,
  targetScope: ReturnType<typeof resolveTargetScope>,
): TokensStudioSetStatus {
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
  targetScope: ReturnType<typeof resolveTargetScope>,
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

export function getTokensStudioSets(
  tokens: TokenDoc[],
  targetPath: string,
): TokensStudioSet[] {
  const targetScope = resolveTargetScope(targetPath);
  const grouped = new Map<string, TokenDoc[]>();

  tokens.forEach((token) => {
    const sourceFile = normalizeSourceFile(token.sourceFile);
    if (!isEligibleSourceFile(sourceFile)) {
      return;
    }
    if (!includesTargetSource(sourceFile, targetScope)) {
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
    .map((entry, index) => ({
      name: entry.name,
      sourceFile: entry.sourceFile,
      status: entry.status,
      order: index + 1,
      downloadName: getTokenSetDownloadName(entry.name),
      json: JSON.stringify(buildTokenTree(entry.tokens), null, 2),
    }));
}
