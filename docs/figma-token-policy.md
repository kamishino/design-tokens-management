# Figma Token Policy

This document explains which tokens are intended for Figma-facing export in this repo.

The authoritative source of truth is the machine-readable policy in [src/config/figma-export-policy.ts](/D:/Tools/design-tokens-management/src/config/figma-export-policy.ts). This page explains that policy in human terms.

## Figma-ready by default

The default `optimized` export is curated for designers working with Figma Variables or Tokens Studio import flows.

Included by default:

- Raw and semantic color tokens such as `color.*`, `brand.*`, `bg.*`, `text.*`, `border.*`, and `action.*`
- Spacing primitives from `spacing.*`
- Radius primitives from `radius.*`
- Opacity primitives from `opacity.*`
- Typography families, sizes, weights, line heights, and related font tokens
- Modular scale values from `scale.*`
- Client and project overrides for the selected export target

## Hidden by default

These token families stay out of the default curated export because they are noisy, implementation-specific, or do not map cleanly to a Variables-first Figma workflow:

- Motion tokens from animation files, including `duration` and `cubicBezier`
- Breakpoint tokens
- Grid and container layout internals
- Shadow tokens
- Z-index and stacking tokens
- Other uncategorized system/internal token families

## Export modes

- `optimized`
  - Uses the curated Figma policy
  - Best for designer handoff and Figma import
- `full`
  - Keeps the broader target token set
  - Best for engineering review, audit, or advanced tooling

## Target behavior

Figma export is target-aware.

- `global`
  - exports global foundation tokens only
- `client/project`
  - exports the resolved global → client → project context for that target

This prevents unrelated brands and projects from leaking into the same Figma export.

## Practical examples

- `brand.accent` from `tokens/clients/chinmot-design/theme.json`
  - included in optimized export
- `font.family.base` from `tokens/clients/chinmot-design/typography.json`
  - included in optimized export
- `ease.standard.default` from `tokens/global/base/animation.json`
  - hidden in optimized export
- `shadow.sm` from `tokens/global/base/shadows.json`
  - hidden in optimized export
- `zIndex.100` from `tokens/global/base/z-index.json`
  - hidden in optimized export
