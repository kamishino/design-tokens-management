# 💡 IDEA: Token-Aware Lab Initialization

**ID:** 109
**Type:** IDEA
**Slug:** token-aware-init
**Status:** APPROVED
**Chosen Option:** Option A (The Lazy Resolver)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/playground/FloatingLab.tsx` (Current UI logic).
- `src/utils/token-graph.ts` (Contains `getPrioritizedTokenMap`).
- `src/App.tsx` (Host component).

✅ Functions Verified: 
- `getPrioritizedTokenMap`: Returns a Map of token names to docs based on project priority.
- `FloatingLab`: Receives `globalTokens` and `projectId`.

⚠️ Assumptions Made: 
- The "Morning Black" issue is caused by the UI only checking the `overrides` state. If `overrides` is empty, it falls back to `#000000`.
- We can map CSS variables (e.g., `--brandPrimary`) back to token names (e.g., `brand.primary`) to perform lookups in the graph.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Eliminate the "Midnight Bug" by making the Floating Bar aware of the design system's initial state. Instead of starting with empty "..." labels and black swatches, the Lab will intelligently resolve the current "Winning" values from the Token Graph (Global vs. Client) when no user override is present. This ensures the Studio is "pre-warmed" and reflects the actual design state on first load.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The current UI only reflects *changes*. On a fresh load, there are no changes, so the Lab appears empty or broken. By using the prioritized token map, we provide a robust fallback that respects client-specific shadowing.
- **Why this option?** Option A is the most architecturaly sound. It leverages our existing Token Graph intelligence at the UI layer without polluting the user's tuning history with redundant initial values.

## 3. Core Problem 🚩

- Color swatches show Black (#000000) on first load.
- Reference badges show "..." because they can't find a matching token name.
- Typography Scale and Fonts default to hardcoded values rather than the project's actual definitions.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Project Path Propagation** | Must Have | Pass the full project path to `FloatingLab`. |
| **Prioritized Lookup** | Must Have | Build a lookup map in `FloatingLab` using `getPrioritizedTokenMap`. |
| **Smart Fallbacks** | Must Have | Fall back to graph values for Colors, Fonts, and Scale. |
| **Token-to-CSS Mapping** | Must Have | Establish a map between Lab variables and Token paths. |

## 5. Technical Approach 🏗️

- **App.tsx**: Pass `currentPath` (the CSS file path) to `FloatingLab`.
- **FloatingLab.tsx**:
    - Use `useMemo` to generate a `prioritizedMap` from `globalTokens` and the project path.
    - Implement `getResolvedValue(variable, fallback)`:
        1. Check `overrides[variable]`.
        2. If missing, look up the equivalent token path in `prioritizedMap`.
        3. If still missing, use the hardcoded `fallback`.
    - Update all UI bindings to use `getResolvedValue`.

## 6. Success Criteria ✅

- [ ] On first load, color swatches show the project's actual primary/accent colors.
- [ ] Typography scale ratio matches the project's `scale.json` or override.
- [ ] Font labels show the actual typeface names from the Token Graph.

## 7. Estimated Timeline ⏳

- 45 minutes.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/109-S1-IDEA-token-aware-init.md` to create detailed specification.
