# 🌉 HANDOFF: Restore Missing App Imports

**ID:** 097
**Type:** HANDOFF
**Slug:** fix-missing-imports
**Status:** READY
**Target:** Senior AI Engineer

---

## 1. Objective 🎯
Restore the missing import block in `App.tsx`.

## 4. The Battle Plan 🔨

1.  Add the following block to `src/App.tsx`:
```typescript
import { TokenViewer } from "./components/TokenViewer"
import { StudioView } from "./components/studio/StudioView"
import { DocsPortal } from "./components/docs/DocsPortal"
import { useTokenLoader } from './hooks/useTokenLoader'
import { usePersistentPlayground } from './hooks/usePersistentPlayground'
import { FloatingLab } from './components/playground/FloatingLab'
import { useGlobalTokens } from './hooks/useGlobalTokens'
```

---

**Execution starts now.**
