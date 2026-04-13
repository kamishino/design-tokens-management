# 💡 IDEA: Studio Inspector Mode (Playground V2)

**ID:** 088
**Type:** IDEA
**Slug:** studio-inspector-mode
**Status:** APPROVED
**Chosen Option:** Option B (The Visual Inspector Mode)

---

## 0. PRE-FLIGHT VERIFICATION 🔍

🔍 ASSUMPTION VERIFICATION REPORT

✅ Files Verified: 
- `src/components/studio/StudioView.tsx` (Target for "Inspect Mode" toggle)
- `src/components/playground/FloatingLab.tsx` (Target for token displaying)
- `src/components/studio/templates/*.tsx` (Templates to be inspected)

✅ Functions Verified: 
- `StudioView` structure allows wrapping templates in an interactive container.
- `FloatingLab` currently accepts props but needs a way to receive "focused tokens" from the outside.

⚠️ Assumptions Made: 
- We can trace which tokens are used by a React component at runtime (using data attributes or context interception).
- The `FloatingLab` can be controlled programmatically to expand specific sections.

🚫 Hallucination Risks: None

Status: ✅ CLEAR TO PROCEED

## 1. The Vision 👁️

Transform the Studio into a truly interactive **"Design Inspector"**. Instead of just looking at templates, designers can toggle **"Inspect Mode"**. When active, clicking any UI element (like a Primary Button) immediately summons the **Floating Lab**, pre-filtered to show exactly the tokens driving that element (e.g., `action.primary.bg`, `typography.label`). This closes the loop between "Seeing" and "Tuning".

## 2. Decision Reasoning 🧠

- **Diagnostic Insights:** The user wants to use Full Page templates but needs a "Designer-centric" way to manipulate them using the Floating Lab. Manually searching for `button.bg` in the Lab while looking at a template is high friction.
- **Why this option?** Point-and-click inspection is the gold standard for design tools (like Chrome DevTools or Figma). It maximizes the utility of the full-page templates.

## 3. Core Problem 🚩

- Templates are static; tweaking them requires guessing which token corresponds to which element.
- The `FloatingLab` is disconnected from the main view context.
- Designers struggle to map the visual result back to the abstract token name.

## 4. Key Features (MVP Scope) 🎯

| Feature | MoSCoW | Notes |
| ----------- | ----------- | ----------------- |
| **Inspect Mode Toggle** | Must Have | Button in Studio Toolbar to enable/disable. |
| **Data-Token Attributes** | Must Have | Update UI components to carry `data-tokens="color.primary, spacing.md"` attributes. |
| **Click-to-Reveal** | Must Have | Clicking an element sends its `data-tokens` list to the Floating Lab. |
| **Lab Auto-Filter** | Should Have | The Lab filters its view to show only the received tokens. |
| **Hover Highlight** | Should Have | Visual outline on elements when inspecting. |

## 5. Technical Approach 🏗️

- **Studio Context:** Create a `StudioContext` to share "Inspect Mode" state and "Selected Tokens".
- **Instrument Templates:** Manually add `data-inspect` and `data-tokens` attributes to key elements in `LandingPage.tsx` (MVP start).
- **Global Click Handler:** In `StudioView`, capture clicks in Inspect Mode. Parse `data-tokens` from the target (and parents).
- **Floating Lab Upgrade:** Add a `filteredIds` prop. If set, only show those tokens.

## 6. Success Criteria ✅

- [ ] "Inspect" toggle appears in Studio Toolbar.
- [ ] Clicking the "Sign Up" button in Landing Page opens Floating Lab showing `action.primary.*` tokens.
- [ ] Changing a value in Lab updates the button instantly.

## 7. Estimated Timeline ⏳

- 2 hours.

## 8. Next Step 🚀

Run `/kamiflow:core:spec ./.kamiflow/tasks/088-S1-IDEA-studio-inspector-mode.md` to create detailed specification.
