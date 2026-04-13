export interface ExportTargetScope {
  clientRoot: string;
  clientId?: string;
  projectRoot?: string;
  projectId?: string;
}

export function normalizeExportSourceFile(filePath: string): string {
  return filePath.replace(/\\/g, "/");
}

export function resolveExportTargetScope(
  targetPath: string,
): ExportTargetScope | null {
  if (!targetPath || targetPath === "global") {
    return null;
  }

  const normalizedTarget = normalizeExportSourceFile(targetPath).replace(
    /\/+$/,
    "",
  );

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

export function includesExportTargetSource(
  sourceFile: string,
  targetScope: ExportTargetScope | null,
): boolean {
  const normalizedSource = normalizeExportSourceFile(sourceFile);

  if (!targetScope) {
    return normalizedSource.startsWith("/tokens/global/");
  }

  if (normalizedSource.startsWith("/tokens/global/")) {
    return true;
  }

  return normalizedSource.startsWith(targetScope.clientRoot);
}

export function getExportTargetSourceBucket(
  sourceFile: string,
  targetScope: ExportTargetScope | null,
): number {
  const normalizedSource = normalizeExportSourceFile(sourceFile);

  if (normalizedSource.startsWith("/tokens/global/")) {
    return 1;
  }

  if (
    targetScope?.projectRoot &&
    normalizedSource.startsWith(targetScope.projectRoot)
  ) {
    return 3;
  }

  return 2;
}

export function getExportTargetSlug(targetPath: string): string {
  const targetScope = resolveExportTargetScope(targetPath);

  if (!targetPath || targetPath === "global") {
    return "global";
  }

  if (targetScope?.clientId && targetScope.projectId) {
    return `${targetScope.clientId}--${targetScope.projectId}`;
  }

  if (targetScope?.clientId) {
    return targetScope.clientId;
  }

  return normalizeExportSourceFile(targetPath)
    .replace(/^\/+/, "")
    .replace(/\/+/g, "--")
    .replace(/[^a-zA-Z0-9_-]/g, "-");
}
