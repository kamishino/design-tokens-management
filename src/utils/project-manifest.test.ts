import { describe, expect, it } from "vitest";
import type { Project } from "../schemas/manifest";
import {
  DEFAULT_PROJECT_BRAND,
  getProjectBrand,
  getProjectSourceRoot,
  getProjectStylesheetPath,
} from "./project-manifest";

const baseProject: Project = {
  name: "chinmot-design/website",
  client: "chinmot-design",
  project: "website",
  path: "/tokens/chinmot-design/website/variables.css",
  files: ["variables.css"],
  lastBuild: "2026-04-13T00:00:00.000Z",
};

describe("project-manifest helpers", () => {
  it("returns the explicit brand from metadata", () => {
    expect(
      getProjectBrand({
        ...baseProject,
        metadata: { brand: "chinmot-design" },
      }),
    ).toBe("chinmot-design");
  });

  it("falls back to the default brand when metadata is missing", () => {
    expect(getProjectBrand(baseProject)).toBe(DEFAULT_PROJECT_BRAND);
  });

  it("derives the source root and built stylesheet paths", () => {
    expect(getProjectSourceRoot(baseProject)).toBe(
      "/tokens/clients/chinmot-design/projects/website",
    );
    expect(getProjectStylesheetPath(baseProject)).toBe(
      "/tokens/chinmot-design/website/variables.css",
    );
  });
});
