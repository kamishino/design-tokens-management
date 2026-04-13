# 💡 IDEA: Reference Picker Metadata Overhaul

**ID:** 071
**Type:** IDEA
**Slug:** reference-picker-metadata
**Status:** APPROVED
**Chosen Option:** Option B (The High-Fidelity Badge)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/ReferencePicker.tsx`: Existing rendering loop for token results identified.
- `src/utils/token-parser.ts`: `TokenDoc` interface confirmed to have `resolvedValue` and `sourceFile`.

✅ **Functions Verified:**
- `ReferencePicker`: Currently only displays `token.name` and `token.sourceFile`.

⚠️ **Assumptions Made:**
- All tokens in the Global Base have been successfully enriched with `resolvedValue` during the `useGlobalTokens` loading phase.
- We will use a bullet separator (`•`) to cleanly group filename and value.

🚫 **Hallucination Risks:** None.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Bring transparency to the reference selection process by exposing the terminal values of tokens directly within the autocomplete dropdown. By upgrading the metadata block to include both the source file and the terminal hex/value, users can make informed linking decisions without needing to leave the editor modal to check the "Global Base" library.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You reported that seeing the token name alone isn't enough; you need to know the actual value (e.g. hex code) to ensure you're picking the right reference.
- **Why this option?** Option B strikes the perfect balance between information density and visual cleanliness. Grouping the metadata on a single muted line keeps the list compact and readable, mimicking the professional UX of design system tools like Figma.

## 3. Core Problem 🚩

- **Selection Blindness:** Users have to guess what a token like `color.blue.500` actually looks like or resolves to.
- **Verification Friction:** Users currently have to memorize values or toggle between views to verify reference integrity.
- **Incomplete Metadata:** The current dropdown leaves whitespace that could be used for high-value technical context.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **Resolved Value Display** | Must Have | Show the terminal hex/raw value. |
| **Metadata Grouping** | Must Have | Combine filename and value with a separator. |
| **Muted Styling** | Must Have | Use `gray.400` or `gray.500` for secondary info. |
| **Monospace Value** | Should Have | Use monospace for the value part only. |

## 5. Technical Approach 🏗️

1. **Component Refactor:** Update the result item loop in `ReferencePicker.tsx`.
2. **Metadata String:** Create a cohesive secondary text block:
   ```tsx
   <HStack gap={1} color="gray.400" fontSize="9px">
     <Text>{token.sourceFile.split('/').pop()}</Text>
     <Text>•</Text>
     <Text fontFamily="monospace">{token.resolvedValue}</Text>
   </HStack>
   ```
3. **Conditionals:** Ensure that for non-string values (objects), we use `JSON.stringify` or a fallback.

## 6. Success Criteria ✅

- [ ] Every item in the reference picker shows its terminal value.
- [ ] Filename and Value are visually separated and legible.
- [ ] Monospace font is used for the technical value to distinguish it from the descriptive name.

## 7. Estimated Timeline ⏳

1 Hour (UI refinement).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/071-S1-IDEA-reference-picker-metadata.md` to create detailed specification.
