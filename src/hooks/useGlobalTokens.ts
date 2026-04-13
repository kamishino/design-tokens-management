import { useState, useEffect, useMemo } from "react";
import { getDynamicTokenFiles, fetchTokenJson } from "../utils/token-data";
import { parseTokensToDocs } from "../utils/token-parser";
import { enrichTokensWithLineage } from "../utils/token-graph";
import type { TokenDoc } from "../utils/token-parser";

interface UseGlobalTokensOptions {
  enabled?: boolean;
  paths?: string[];
}

export const useGlobalTokens = ({
  enabled = true,
  paths,
}: UseGlobalTokensOptions = {}) => {
  const [globalTokens, setGlobalTokens] = useState<TokenDoc[]>([]);
  const [loading, setLoading] = useState(enabled);
  const [refreshSync, setRefreshSync] = useState(0);
  const tokenPaths = useMemo(
    () => paths ?? getDynamicTokenFiles().map((file) => file.path),
    [paths],
  );

  const refresh = () => setRefreshSync((prev) => prev + 1);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchAll = async () => {
      setLoading(true);
      try {
        const results = await Promise.all(
          tokenPaths.map(async (path) => ({
            json: await fetchTokenJson<Record<string, unknown>>(path),
            filename: path,
          })),
        );
        let aggregated: TokenDoc[] = [];

        results.forEach(({ json, filename }) => {
          aggregated = aggregated.concat(parseTokensToDocs(json, [], filename));
        });

        // Enrich with graph relationships and deep resolution
        const enriched = enrichTokensWithLineage(aggregated);

        if (!cancelled) {
          setGlobalTokens(enriched);
        }
      } catch (e) {
        console.error("Failed to fetch global tokens", e);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void fetchAll();

    return () => {
      cancelled = true;
    };
  }, [enabled, refreshSync, tokenPaths]);

  return { globalTokens, loading, refresh };
};
