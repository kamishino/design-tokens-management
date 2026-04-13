import { useMemo } from "react";
import type { Manifest } from "../schemas/manifest";
import { getTokenFilePaths } from "../utils/token-data";
import { useGlobalTokens } from "./useGlobalTokens";

interface UseBootstrapTokensOptions {
  manifest: Manifest | null;
  selectedProject: string;
}

function getSelectionBootstrapPaths(
  allPaths: string[],
  manifest: Manifest | null,
  selectedProject: string,
): string[] {
  const bootstrapPaths = new Set<string>();

  allPaths
    .filter((path) => path.startsWith("/tokens/global/"))
    .forEach((path) => bootstrapPaths.add(path));

  if (!selectedProject) {
    return Array.from(bootstrapPaths);
  }

  if (selectedProject.endsWith(".json")) {
    const normalizedPath = selectedProject.replace(/^\/+/, "/");
    bootstrapPaths.add(normalizedPath);

    const pathMatch = normalizedPath.match(
      /^\/tokens\/clients\/([^/]+)(?:\/projects\/([^/]+))?/,
    );
    if (pathMatch) {
      const [, clientId, projectId] = pathMatch;
      allPaths
        .filter((path) => path.startsWith(`/tokens/clients/${clientId}/`))
        .filter((path) =>
          projectId
            ? !path.includes("/projects/") ||
              path.startsWith(`/tokens/clients/${clientId}/projects/${projectId}/`)
            : !path.includes("/projects/"),
        )
        .forEach((path) => bootstrapPaths.add(path));
    }

    return Array.from(bootstrapPaths);
  }

  const selectedProjectEntry = manifest?.projects[selectedProject];
  if (!selectedProjectEntry) {
    return Array.from(bootstrapPaths);
  }

  allPaths
    .filter((path) => path.startsWith(`/tokens/clients/${selectedProjectEntry.client}/`))
    .filter(
      (path) =>
        !path.includes("/projects/") ||
        path.startsWith(
          `/tokens/clients/${selectedProjectEntry.client}/projects/${selectedProjectEntry.project}/`,
        ),
    )
    .forEach((path) => bootstrapPaths.add(path));

  return Array.from(bootstrapPaths);
}

export function useBootstrapTokens({
  manifest,
  selectedProject,
}: UseBootstrapTokensOptions) {
  const bootstrapPaths = useMemo(
    () =>
      getSelectionBootstrapPaths(getTokenFilePaths(), manifest, selectedProject),
    [manifest, selectedProject],
  );

  return useGlobalTokens({ paths: bootstrapPaths });
}
