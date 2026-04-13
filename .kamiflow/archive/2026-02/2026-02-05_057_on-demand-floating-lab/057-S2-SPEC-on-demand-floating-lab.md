# 📋 SPEC: On-Demand Floating Lab Visibility

**ID:** 057
**Type:** SPEC
**Slug:** on-demand-floating-lab
**Status:** DRAFT

---

## 1. Goal 🎯

Isolate the design experimentation tools (Floating Lab) to the Studio view while providing an optional, manually-triggered access point in the Explorer view.

## 2. Lock 2: Schema & Interfaces 🔒

### `TokenViewerProps` Extension
Update the interface in `src/components/TokenViewer.tsx`:
```typescript
interface TokenViewerProps {
  // ... existing
  showLab: boolean;
  onToggleLab: () => void;
}
```

## 3. State Management 🧠

### Visibility Logic (Centralized in `App.tsx`)
- `viewMode === 'studio'`: Visibility = **FORCED TRUE**
- `viewMode === 'docs'`: Visibility = **FORCED FALSE**
- `viewMode === 'explorer'`: Visibility = **USER CONTROLLED** (defaults to `false`)

### Storage Key
`kami_explorer_lab_visible` (Boolean string)

## 4. UI Layout 🏗️

### Explorer Header (TokenViewer)
- **Location:** Inside the right-hand action cluster, next to the "Studio" button.
- **Component:** `IconButton` (Chakra UI).
- **Icon:** `LuFlaskConical`.
- **Tooltip:** "Toggle Design Lab".
- **Visual State:** Highlighted (blue) when active, ghost/gray when inactive.

## 5. Technical Strategy 🏗️

1. **App.tsx State:**
   ```typescript
   const [showLab, setShowLab] = useState(false);
   ```
2. **Computed Visibility:**
   ```typescript
   const isLabActuallyVisible = (viewMode === 'studio') || (viewMode === 'explorer' && showLab);
   ```
3. **Prop Injection:**
   Pass `showLab` and a toggle callback to `TokenViewer`.

---

**Lock 1 Applied:** Context anchored to `App.tsx` global layout.
**Lock 2 Applied:** Defined `showLab` logic and prop interfaces before refactoring.
