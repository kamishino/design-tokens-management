# 🏭 SPECIFICATION: Context-Aware Token Viewer

**ID:** 047
**Type:** SPEC
**Slug:** context-aware-token-viewer
**Parent:** 047-S1-IDEA-context-aware-token-viewer.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with VS Code-like navigation.
- **Core Painkiller:** Khắc phục tình trạng Viewer không phản hồi khi click vào file trong Sidebar bằng cách triển khai bộ lọc thông minh (Focus Mode).

## 1. User Stories 👤

- **Story:** As a Designer, I want the viewer to only show tokens from the file I clicked in the sidebar so I don't have to scroll through irrelevant categories.
  - _Acceptance:_ If `selectedProject` is a file path (ends in .json), only the matching category is displayed.
- **Story:** As a User, I want to know exactly which file I am currently focusing on and how to go back to the full view.
  - _Acceptance:_ A "Focus Header" appears with the filename and a "Clear" button.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// Define Viewer Context Type
export type ViewerMode = 'project' | 'file-focus' | 'all-primitives';

export interface ViewerState {
  mode: ViewerMode;
  focusFile: string | null; // e.g. "colors.json"
}
```

## 3. API Signatures & Interfaces 🔌

- **Utility:** `isJsonFile(path: string): boolean`
- **Utility:** `extractFilename(path: string): string`
- **Component:** `FocusHeader(props: { filename: string, onClear: () => void })`

## 4. Business Logic & Workflows 🧠

1.  **Selection Analysis:**
    - Khi `selectedProject` thay đổi:
    - Nếu `selectedProject.endsWith('.json')` -> Mode = `file-focus`.
    - Nếu `manifest.projects[selectedProject]` tồn tại -> Mode = `project`.
    - Ngược lại -> Mode = `all-primitives`.
2.  **Filtering Logic:**
    - `displayCategories = categories.filter(cat => mode === 'file-focus' ? selectedProject.includes(cat.id) : true)`.
3.  **Breadcrumb Display:**
    - Nếu ở `file-focus`, hiển thị thanh ngang: `Focused on: [filename] (Clear)`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `selectedProject = "global/base/colors.json"` -> `displayCategories` chỉ chứa 1 item có ID "colors.json".
- **TC-2:** `selectedProject = "brand-a/app-1"` -> `displayCategories` chứa tất cả primitives.
- **TC-3:** Nhấn nút "Clear" phải gọi `onProjectChange('')` để reset viewer.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional, informative, low clutter.
- **Key Elements:**
    - **Focus Header:** Màu nền `blue.50`, icon `LuInfo`, nút Close nhỏ gọn.
    - **Empty State:** Nếu không tìm thấy file, hiển thị "No tokens found in this file context".

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Nơi thực hiện logic filter.
- **`App.tsx`**: Nhận sự kiện reset từ `onProjectChange`.

## 7. Non-Goals & Constraints ⛔

- Không thay đổi cấu trúc của `globalTokens` (chỉ thay đổi cách hiển thị).
- **Constraint:** Logic filter phải nằm trong `useMemo` để đảm bảo hiệu suất.
