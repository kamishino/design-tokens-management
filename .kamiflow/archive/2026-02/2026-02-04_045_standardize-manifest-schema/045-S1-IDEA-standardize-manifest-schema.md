# 💡 IDEA: Standardize Manifest Schema & Refactor Any

**ID:** 045
**Type:** IDEA
**Slug:** standardize-manifest-schema
**Status:** APPROVED
**Chosen Option:** Option B (The Domain Architect)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 **ASSUMPTION VERIFICATION REPORT**

✅ **Files Verified:**
- `public/tokens/manifest.json` (Existing flat structure confirmed)
- `src/components/TokenViewer.tsx` (Local Manifest interface found)
- `src/schemas/tokens.ts` (Existing Zod primitives confirmed)

✅ **Functions Verified:**
- `groupTokensByFile` @ `src/utils/token-grouping.ts` (Target for refactoring)
- `useColorSync` @ `src/hooks/useColorSync.ts` (Target for refactoring)

✅ **Dependencies Verified:**
- `zod` (Installed and active)

⚠️ **Assumptions Made:**
- Overrides can be represented as `Record<string, string | number | TypographyValue>` where `TypographyValue` is a structured object.
- Client metadata extension won't break existing `manifest.json` loaders if fields are optional.

🚫 **Hallucination Risks:** None detected.

Status: ✅ **CLEAR TO PROCEED**

---

## 1. The Vision 👁️

Establish a centralized, domain-aware Type System that eliminates `any` types across the application. By defining a strict Manifest Schema and structured Overrides, we ensure high reliability during multi-client token management and provide superior developer experience through IDE Intellisense.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current use of `any` for overrides and local interfaces for the manifest makes the codebase fragile and difficult to maintain. As we add more clients and projects, type-safety becomes the "source of truth" for code quality.
- **Why this option?** Option B provides a professional balance. It doesn't just "fix" the any's; it models the data according to the business logic (Color vs Typography overrides). It also paves the way for future UI enhancements by adding a structured `ClientProfile`.

## 3. Core Problem 🚩

- **Type Blindness:** `any` hides potential bugs in token processing logic.
- **Fragmented Truth:** Manifest interfaces are redefined in multiple components (`TokenViewer`, `FileExplorer`).
- **Limited Metadata:** Current structure lacks business-level info about Clients (logos, primary colors).
- **Scale Risk:** Without a strict schema, adding complex projects might cause runtime crashes during token injection.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Central Schema File** | Must Have | Create `src/schemas/manifest.ts` |
| **Typed Overrides** | Must Have | Use Discriminated Unions for different token types |
| **ClientProfile Metadata** | Must Have | Add `logo`, `description`, and `brandColors` to Client model |
| **90% 'any' Removal** | Must Have | Refactor `TokenViewer`, `StudioColorPicker`, and core Hooks |
| **Zod-Linked Types** | Should Have | Use Zod to define the schema and export TS Types via `z.infer` |
| **Intellisense Docs** | Should Have | Add JSDoc comments to schema fields |

## 5. Technical Approach 🏗️

- **Schema Architecture:** 
    - Define `ProjectSchema`, `ClientProfileSchema`, and `ManifestSchema` in `src/schemas/manifest.ts`.
    - Export types using `export type Manifest = z.infer<typeof ManifestSchema>`.
- **Refactoring Strategy:**
    - Start from the edges (Hooks and Utils) and move toward the center (Components).
    - Replace `any` with specific Unions like `string | number | TypographyObject`.
- **Validation:** 
    - (Optional) Wrap `fetch('/tokens/manifest.json')` with `.parse()` to ensure runtime integrity.

## 6. Success Criteria ✅

- [ ] Zero `any` usages in `src/components/TokenViewer.tsx`.
- [ ] Central `manifest.ts` exists and is imported by at least 3 components.
- [ ] IDE shows correct autocomplete for `overrides` fields (e.g., `.fontSize` inside a typography override).
- [ ] `manifest.json` supports new client metadata fields without breaking existing logic.

## 7. Estimated Timeline ⏳

- 2-3 Days (Intensive refactor and testing).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/045-S1-IDEA-standardize-manifest-schema.md` to create detailed specification.
