# 🏭 SPECIFICATION: Activity Bar IDE Layout

**ID:** 046
**Type:** SPEC
**Slug:** activity-bar-ide-layout
**Parent:** 046-S1-IDEA-activity-bar-ide-layout.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Figma <--> JSON <--> Frontend Project.
- **Core Painkiller:** Giải phóng không gian Sidebar và làm cho các thành phần quan trọng (Global Primitives) luôn dễ dàng truy cập chỉ qua một cú click trên thanh Activity Bar.

## 1. User Stories 👤

- **Story:** Là một Technical Designer, tôi muốn có một thanh dock riêng biệt ở bên trái để nhanh chóng chuyển đổi giữa danh sách dự án (Projects) và các giá trị gốc (Global) mà không phải tìm kiếm trong các tab nhỏ.
  - _Acceptance:_ Activity Bar hiển thị cố định ở bên trái, nhấn vào icon Globe sẽ mở thẳng cây thư mục Global Primitives.
- **Story:** Là một UI Engineer, tôi muốn Sidebar Explorer tự động cập nhật nội dung dựa trên lựa chọn trên Activity Bar để tập trung hoàn toàn vào context đang làm việc.
  - _Acceptance:_ Sidebar hiển thị tiêu đề và nội dung cây thư mục tương ứng với icon đang chọn.
- **Story:** Là một người dùng thường xuyên, tôi muốn khi mở lại ứng dụng, hệ thống vẫn giữ đúng Panel Sidebar mà tôi đã sử dụng trước đó.
  - _Acceptance:_ Trạng thái `activePanel` được lưu vào `localStorage`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
/**
 * 1. Activity Bar Item Definition
 */
export type SidebarPanelId = 'explorer' | 'primitives' | 'search' | 'settings';

export interface ActivityBarItem {
  id: SidebarPanelId;
  icon: any; // Lucide icon type
  label: string;
  shortcut?: string;
}

/**
 * 2. Activity Bar State
 */
export interface ActivityBarState {
  activePanel: SidebarPanelId;
  isSidebarOpen: boolean;
}

/**
 * 3. Component Hierarchy Update
 * HStack (Root)
 *  ├── ActivityBar (New Column)
 *  ├── FileExplorer (Sidebar Column - Context-aware)
 *  └── Main Workspace (Existing ViewVStack)
 */
```

## 3. API Signatures & Interfaces 🔌

### 3.1 Components
- **`ActivityBar(props: { activePanel: SidebarPanelId, onPanelChange: (id: SidebarPanelId) => void })`**: Component dock chứa các icon điều hướng.
- **`FileExplorer(props: { manifest: Manifest, context: SidebarPanelId, activePath: string | null, onSelect: (path: string, key: string) => void })`**: Refactor component cũ để nhận `context` từ Activity Bar.

## 4. Business Logic & Workflows 🧠

1.  **State Lifting Workflow:**
    - Di chuyển state `context` từ local `FileExplorer.tsx` lên `TokenViewer.tsx`.
    - Activity Bar gửi sự kiện `onPanelChange` → `TokenViewer` cập nhật state → Sidebar render lại cây tương ứng.
2.  **Sidebar Content Resolver:**
    - Nếu `activePanel === 'explorer'` → Render `mapManifestToTree(manifest)`.
    - Nếu `activePanel === 'primitives'` → Render `generateGlobalTree()`.
3.  **Persistence Workflow:**
    - Đồng bộ `activePanel` với `localStorage.setItem('ide_active_panel', id)`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** Clicking Globe icon updates `activePanel` to `'primitives'`.
- **TC-2:** Sidebar displays "GLOBAL" header when context is `'primitives'`.
- **TC-3:** Active state persists across refresh via `localStorage`.

### Assertion Strategy
- Unit test for `ActivityBar` using Vitest to ensure callback execution.
- Integration test in `TokenViewer` to verify sidebar content switching.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional Dark Dock (IDE style).
- **Key Elements:**
    - **Activity Bar:** Width 48px, background `gray.900`.
    - **Active Indicator:** 2px left border on active icon.
    - **Dense Sidebar:** Maximize text visibility.

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Main orchestrator.
- **`FileExplorer.tsx`**: Becomes a passive container.

## 7. Non-Goals & Constraints ⛔

- No real search functionality in this task.
- No drag-and-drop icon reordering.
- **Constraint:** Activity Bar must be persistent even if Sidebar is toggled.

## 8. Open Questions ❓

- Should we add a 'Collapse Sidebar' toggle at the bottom of the Activity Bar?

---
