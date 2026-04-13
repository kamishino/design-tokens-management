import type { Project } from "../schemas/manifest";

export const DEFAULT_PROJECT_BRAND = "core";

export function getProjectBrand(project: Project): string {
  const metadata = project.metadata;
  if (metadata && typeof metadata === "object") {
    const maybeBrand = (metadata as Record<string, unknown>).brand;
    if (typeof maybeBrand === "string" && maybeBrand.trim()) {
      return maybeBrand;
    }
  }

  return DEFAULT_PROJECT_BRAND;
}

export function getProjectSourceRoot(project: Project): string {
  return `/tokens/clients/${project.client}/projects/${project.project}`;
}

export function getProjectStylesheetPath(project: Project): string {
  return `/tokens/${project.client}/${project.project}/variables.css`;
}
