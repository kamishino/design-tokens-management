# 🏭 SPECIFICATION: Standardize Manifest Schema & Refactor Any

**ID:** 045
**Type:** SPEC
**Slug:** standardize-manifest-schema
**Parent:** 045-S1-IDEA-standardize-manifest-schema.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with a 3-level architecture (Global > Clients > Projects).
- **Core Painkiller:** Loại bỏ "điểm mù" kiểu dữ liệu (Type Blindness) do sử dụng `any`, trung tâm hóa Manifest Schema và thắt chặt Overrides để đảm bảo hệ thống luôn tin cậy khi mở rộng.

## 1. User Stories 👤

- **Story:** As a Developer, I want the `manifest.json` structure defined centrally so I don't have to redefine interfaces in multiple components.
  - _Acceptance:_ File `src/schemas/manifest.ts` exists and is exported.
- **Story:** As a UI Engineer, I want IDE intellisense for `overrides` so I can see sub-properties of Typography tokens instead of just `any`.
  - _Acceptance:_ Overrides are defined using Discriminated Unions based on Token Type.
- **Story:** As an Architect, I want to include Client Metadata (logos, primary colors) in the manifest to support branded dashboard views.
  - _Acceptance:_ Schema supports optional client-specific metadata fields.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
import { z } from 'zod';

/**
 * 1. Client Profile Schema
 * Metadata specific to a brand/client
 */
export const ClientProfileSchema = z.object({
  id: z.string(),
  name: z.string(),
  logo: z.string().url().optional(),
  primaryColor: z.string().optional(), // CSS Color string
  description: z.string().optional(),
  website: z.string().url().optional(),
});

/**
 * 2. Project Schema
 * Details about a specific token project/output
 */
export const ProjectSchema = z.object({
  name: z.string(),
  client: z.string(),
  project: z.string(),
  path: z.string(), // Path to variables.css
  files: z.array(z.string()),
  lastBuild: z.string().datetime(),
  metadata: z.record(z.string(), z.any()).optional(),
});

/**
 * 3. Manifest Schema (Main Entry)
 */
export const ManifestSchema = z.object({
  version: z.string(),
  lastUpdated: z.string().datetime(),
  clients: z.record(z.string(), ClientProfileSchema).optional(), // NEW: Client metadata
  projects: z.record(z.string(), ProjectSchema),
});

/**
 * 4. Token Overrides Schema
 * Models the dynamic state of the playground
 */
export type TypographyValue = {
  fontFamily: string;
  fontSize: string;
  fontWeight: string | number;
  lineHeight: string | number;
};

export type TokenValue = string | number | TypographyValue;

export interface TokenOverrides {
  [tokenName: string]: TokenValue;
}

// Inferred Types for TS usage
export type Manifest = z.infer<typeof ManifestSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type ClientProfile = z.infer<typeof ClientProfileSchema>;
```

## 3. API Signatures & Interfaces 🔌

- **Hook:** `useTokenLoader(projectPath: string | undefined): void` (Refactored to use explicit string type)
- **Utility:** `groupTokensByFile(tokens: TokenSet, search?: string): TokenCategory[]` (Refactored from any)
- **Component Props:**
  - `TokenViewer(props: { manifest: Manifest, overrides: TokenOverrides, ... })`
  - `FileExplorer(props: { manifest: Manifest, ... })`

## 4. Business Logic & Workflows 🧠

1.  **Strict Validation:** Use `ManifestSchema.parse(data)` when loading `manifest.json`.
2.  **Branding Logic:** Look up `manifest.clients[project.client]` to display branding assets in the Viewer.
3.  **Override Type-Checking:** Enforce structure for Typography overrides (Must have all 4 properties).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `ManifestSchema` validation must pass for existing `manifest.json` structure.
- **TC-2:** Attempting to assign an incomplete typography object to `TokenOverrides` must trigger a TS error.
- **TC-3:** `generateStudioMockData` must output objects compatible with the new schemas.

### Assertion Strategy
- Use **Vitest** for schema validation tests.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Standardized, high-quality developer experience.
- **Key Elements:**
    - **Intellisense Docs:** JSDoc on schema fields for inline tooltips.
    - **Safe Loading:** Spinner and error state during manifest parsing.

## 6. Integration Points 🔗

- **`manifest.json`**: Physical storage.
- **`TokenViewer.tsx`**: Primary consumer.
- **`useGlobalTokens`**: Needs to return typed data instead of any.

## 7. Non-Goals & Constraints ⛔

- No automated data migration for existing manifests.
- **Constraint:** Maintain backward compatibility for existing `projects` structure.

## 8. Open Questions ❓

- Should we centralize fetch logic into a `useManifest` hook?

---
