import { describe, it, expect } from 'vitest';
import { enrichTokensWithLineage, getPrioritizedTokenMap } from './token-graph';
import type { TokenDoc } from './token-parser';

describe('enrichTokensWithLineage', () => {
  it('should link aliases to primitives as dependents', () => {
    const tokens: Partial<TokenDoc>[] = [
      { id: 'color.blue.600', references: [], dependents: [], value: '#blue' },
      { id: 'brand.primary', references: ['color.blue.600'], dependents: [], value: '{color.blue.600}' },
      { id: 'text.link', references: ['brand.primary'], dependents: [], value: '{brand.primary}' }
    ];

    const enriched = enrichTokensWithLineage(tokens as TokenDoc[]);
    
    const blue = enriched.find(t => t.id === 'color.blue.600');
    const primary = enriched.find(t => t.id === 'brand.primary');
    const link = enriched.find(t => t.id === 'text.link');

    expect(blue?.dependents).toContain('brand.primary');
    expect(primary?.dependents).toContain('text.link');
    
    // Deep resolution check
    expect(primary?.resolvedValue).toBe('#blue');
    expect(link?.resolvedValue).toBe('#blue');
  });
});

describe('getPrioritizedTokenMap', () => {
  const tokens = [
    {
      id: '/tokens/global/base/colors.json:brand.primary',
      name: 'brand.primary',
      path: ['brand', 'primary'],
      value: '#111111',
      references: [],
      dependents: [],
      type: 'color',
      cssVariable: '--brandPrimary',
      jsPath: 'tokens.brand.primary',
      sourceFile: '/tokens/global/base/colors.json',
    },
    {
      id: '/tokens/clients/chinmot-design/colors.json:brand.primary',
      name: 'brand.primary',
      path: ['brand', 'primary'],
      value: '#222222',
      references: [],
      dependents: [],
      type: 'color',
      cssVariable: '--brandPrimary',
      jsPath: 'tokens.brand.primary',
      sourceFile: '/tokens/clients/chinmot-design/colors.json',
    },
    {
      id: '/tokens/clients/chinmot-design/projects/website/colors.json:brand.primary',
      name: 'brand.primary',
      path: ['brand', 'primary'],
      value: '#333333',
      references: [],
      dependents: [],
      type: 'color',
      cssVariable: '--brandPrimary',
      jsPath: 'tokens.brand.primary',
      sourceFile: '/tokens/clients/chinmot-design/projects/website/colors.json',
    },
  ] as TokenDoc[];

  it('prioritizes project tokens for a project key selection', () => {
    const tokenMap = getPrioritizedTokenMap(tokens, 'chinmot-design/website');

    expect(tokenMap.get('brand.primary')?.sourceFile).toBe(
      '/tokens/clients/chinmot-design/projects/website/colors.json',
    );
  });

  it('prioritizes project tokens for a built stylesheet path selection', () => {
    const tokenMap = getPrioritizedTokenMap(
      tokens,
      '/tokens/chinmot-design/website/variables.css',
    );

    expect(tokenMap.get('brand.primary')?.sourceFile).toBe(
      '/tokens/clients/chinmot-design/projects/website/colors.json',
    );
  });
});
