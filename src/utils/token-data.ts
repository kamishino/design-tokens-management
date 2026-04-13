const tokenJsonUrls = import.meta.glob("/tokens/**/*.json", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface TokenFileEntry {
  path: string;
  name: string;
  url: string;
}

export const getTokenFilePaths = (): string[] => Object.keys(tokenJsonUrls);

export const getDynamicTokenFiles = (): TokenFileEntry[] =>
  Object.entries(tokenJsonUrls).map(([path, url]) => ({
    path,
    url,
    name: path.split("/").pop() || "",
  }));

export const getTokenJsonUrl = (path: string): string => tokenJsonUrls[path] || path;

export async function fetchTokenJson<T>(path: string): Promise<T> {
  const response = await fetch(getTokenJsonUrl(path));
  if (!response.ok) {
    throw new Error(`Failed to load ${path}: ${response.status}`);
  }
  return (await response.json()) as T;
}
