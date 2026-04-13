import { useState, useEffect, useCallback } from "react";
import type { Manifest } from "./schemas/manifest";
import { useTokenLoader } from "./hooks/useTokenLoader";
import { usePersistentPlayground } from "./hooks/usePersistentPlayground";
import { WorkspaceLayout } from "./components/workspace/WorkspaceLayout";

async function fetchManifest(): Promise<Manifest | null> {
  try {
    const response = await fetch("/tokens/manifest.json");
    const data = (await response.json()) as Manifest;
    return data;
  } catch (error) {
    console.error("Failed to load manifest:", error);
    return null;
  }
}

function App() {
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [manifestLoading, setManifestLoading] = useState(true);
  const [manifestError, setManifestError] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [, setRecentProjects] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("kami_recent_projects");
    return saved ? JSON.parse(saved) : [];
  });

  const {
    overrides,
    updateOverride,
    discardOverride,
    undo,
    redo,
    canUndo,
    canRedo,
    resetOverrides,
  } = usePersistentPlayground();

  const handleProjectChange = (key: string) => {
    setSelectedProject(key);
    if (key) {
      setRecentProjects((prev) => {
        const next = [key, ...prev.filter((p) => p !== key)].slice(0, 3);
        localStorage.setItem("kami_recent_projects", JSON.stringify(next));
        return next;
      });
    }
  };

  // Undo/Redo global keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        if (e.shiftKey) redo();
        else undo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") redo();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  const loadManifest = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setManifestLoading(true);
    }
    setManifestError(false);
    const nextManifest = await fetchManifest();
    setManifest(nextManifest);
    setManifestError(nextManifest === null);
    setManifestLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const bootstrapManifest = async () => {
      const nextManifest = await fetchManifest();
      if (cancelled) {
        return;
      }

      setManifest(nextManifest);
      setManifestError(nextManifest === null);
      setManifestLoading(false);
    };

    void bootstrapManifest();

    return () => {
      cancelled = true;
    };
  }, []);

  const currentPath = manifest?.projects[selectedProject]?.path;
  useTokenLoader(currentPath);

  return (
    <WorkspaceLayout
      manifest={manifest}
      manifestLoading={manifestLoading}
      manifestError={manifestError}
      selectedProject={selectedProject}
      onProjectChange={handleProjectChange}
      onManifestRefresh={() => loadManifest()}
      overrides={overrides}
      updateOverride={updateOverride}
      discardOverride={discardOverride}
      onReset={resetOverrides}
      undo={undo}
      redo={redo}
      canUndo={canUndo}
      canRedo={canRedo}
    />
  );
}

export default App;
