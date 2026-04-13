import type { TokenDoc } from "../../utils/token-parser";

export interface TreeNode {
  key: string;
  label: string;
  token?: TokenDoc;
  children: TreeNode[];
}

/**
 * Builds a nested tree from a flat list of TokenDoc entries
 * using their `path` arrays for hierarchy.
 */
export const buildTokenTree = (tokens: TokenDoc[]): TreeNode[] => {
  const root: TreeNode[] = [];

  for (const token of tokens) {
    let currentLevel = root;

    for (let i = 0; i < token.path.length; i++) {
      const segment = token.path[i];
      const key = token.path.slice(0, i + 1).join(".");
      const isLeaf = i === token.path.length - 1;

      let existing = currentLevel.find((node) => node.key === key);

      if (!existing) {
        existing = {
          key,
          label: segment,
          token: isLeaf ? token : undefined,
          children: [],
        };
        currentLevel.push(existing);
      } else if (isLeaf && !existing.token) {
        existing.token = token;
      }

      currentLevel = existing.children;
    }
  }

  return root;
};
