# 💡 IDEA: High-Fidelity Token Reference Picker

**ID:** 064
**Type:** IDEA
**Slug:** token-reference-autocomplete
**Status:** APPROVED
**Chosen Option:** Option B (The Tokens Studio Mirror)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

✅ **Files Verified:**
- `src/components/explorer/TokenEditModal.tsx`: Currently has a basic text input for "Value".
- `src/hooks/useGlobalTokens.ts`: Provides access to the full token library needed for the picker scope.

✅ **Functions Verified:**
- `useGlobalTokens`: Confirmed it returns `globalTokens` which contains name, type, and swatch data.

✅ **Dependencies Verified:**
- `@chakra-ui/react`: v3 `Popover` and `List` components for the rich popup.
- `react-icons/lu`: For search and indicator icons.

⚠️ **Assumptions Made:**
- The picker will trigger specifically when the `{` character is detected in the "Value" input.
- Filtering will prioritize "Global Base" tokens that match the current editing token's `type`.

🚫 **Hallucination Risks:** None. Logic relies on existing standard UI patterns.

**Status:** ✅ CLEAR TO PROCEED

---

## 1. The Vision 👁️

Transform the manual token referencing process into a seamless, visual experience inspired by Figma Tokens Studio. Instead of memorizing dot-notation paths, users will get a rich, searchable popup that surfaces matching global tokens with live swatches and source file context, ensuring 100% accuracy in token-to-token linking.

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** You requested a "Rich autocomplete popup" that triggers on the `{` character and prioritizes tokens with matching types from the Global Base.
- **Why this option?** Option B provides the most "Pro-tool" experience. It ensures that designers can visually confirm their references (via swatches) and stay within the "Global Base" domain, preventing accidental circular dependencies with client-specific tokens.

## 3. Core Problem 🚩

- **Manual Entry Errors:** Typing `{color.brand.priamry}` (typo) breaks the build.
- **Discovery Friction:** Users have to leave the Modal to find the exact name of a global token they want to reference.
- **Lack of Visual Confirmation:** Users can't see the color they are linking to until after the Modal is closed.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| :--- | :--- | :--- |
| **"{" Detection Logic** | Must Have | Trigger picker when `{` is typed. |
| **Rich Popup UI** | Must Have | Show Swatch, Name, and Source File in list. |
| **Smart Filtering** | Must Have | Default to matching `type` (e.g. Color for Color). |
| **Selection Injection** | Must Have | Insert `token.name}` into the input on click. |
| **Search Function** | Should Have | Search the reference list independently of the main input. |

## 5. Technical Approach 🏗️

1. **New Component:** Create `src/components/explorer/ReferencePicker.tsx`.
2. **Hook Integration:** Pass `globalTokens` from the `TokenViewer` down to the `TokenEditModal`.
3. **State Logic:**
   - Detect `{` in the `onChange` handler of the Value input.
   - Calculate popup coordinates relative to the input or cursor.
4. **Visual Mapping:**
   - Map `color` tokens to a square `Box` swatch.
   - Map `spacing/dimension` tokens to a ruler or numeric icon.
5. **DOM Management:** Use Chakra v3 `Portal` to ensure the picker floats above the Modal depth.

## 6. Success Criteria ✅

- [ ] Typing `{` in the Value field instantly opens the Reference Picker.
- [ ] List items show accurate swatches for all Global Base color tokens.
- [ ] Clicking an item inserts the correctly formatted reference (e.g. `{color.blue.500}`) and closes the picker.

## 7. Estimated Timeline ⏳

1 Day (UI Integration + Filtering Logic).

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/064-S1-IDEA-token-reference-autocomplete.md` to create detailed specification.
