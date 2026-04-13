# 🏭 SPECIFICATION: High-Performance Inspector

**ID:** 053
**Type:** SPEC
**Slug:** high-performance-inspector
**Parent:** 053-S1-IDEA-high-performance-inspector.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with industrial-grade performance.
- **Core Painkiller:** Triệt tiêu lag (Singleton Tooltip), sửa lỗi lọc (Strict Focus), và hỗ trợ đối chiếu thông minh (Dual-Expand).

## 1. User Stories 👤

- **Story:** As a Designer, when I focus on an alias file, I only want to see that specific file's table to avoid confusion.
  - _Acceptance:_ UI bypasses master grouping if `isJsonFocus` is active.
- **Story:** As a Power User, I want to hover over tokens smoothly without the UI stuttering.
  - _Acceptance:_ Tooltip logic is moved from per-row to a singleton shared overlay.
- **Story:** As an Architect, I want to see the root token of an alias while keeping the alias in view.
  - _Acceptance:_ Clicking a reference expands the foundation section and highlights the root token without switching the main project focus.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// 1. Shared Hover State
export interface HoverState {
  token: TokenDoc | null;
  anchorRect: DOMRect | null; // For positioning the singleton overlay
}

// 2. Navigation Update
export interface JumpParams {
  tokenId: string;
  sourceFile: string;
}
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `InspectorOverlay(props: { state: HoverState })` (Singleton component)
- **Component:** `TokenTable(props: { onHover: (state: HoverState) => void, ... })`
- **Utility:** `toggleSection(group: 'semantic' | 'foundation', forceOpen: boolean): void`

## 4. Business Logic & Workflows 🧠

1.  **Strict Focus Filtering:**
    - If `isJsonFocus === true`:
      - `displayTokens = displayCategories.flatMap(c => c.tokens)`
      - Render 1 Table with `displayTokens`.
    - Else: Render 2 `MasterSection` blocks.
2.  **Tooltip Singleton Logic:**
    - `TokenViewer` maintains `[activeHover, setHover]`.
    - `TokenRow` triggers `onMouseEnter` -> `setHover({ token, rect })`.
    - `InspectorOverlay` renders absolutely based on `rect`.
3.  **Contrast-Aware Jump:**
    - Nhấn vào reference -> Tìm `sourceFile` của root token.
    - Cập nhật `expandedMaster` để đảm bảo `'foundation'` đã mở.
    - Nếu đang ở `isJsonFocus`, tự động mở rộng context để hiện cả file gốc.
    - Highlight dòng đích.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `selectedProject = 'alias/colors.json'`. Foundation section phải có `display: none` hoặc không được render.
- **TC-2:** Hover vào 100 dòng liên tiếp. Memory usage phải ổn định (không tạo thêm Portal nodes).
- **TC-3:** Click reference -> `expandedMaster` phải chứa `'foundation'`.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Solid, Fast, Professional.
- **Key Elements:**
    - **Single Overlay:** 1 Portal duy nhất cho toàn bộ bảng.
    - **Smart Expansion:** Tự động mở rộng vùng Primitives khi cần đối chiếu.

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Host cho Hover State và logic phân vùng mới.
- **`TokenTable.tsx`**: Refactor để loại bỏ logic Tooltip nội bộ.
