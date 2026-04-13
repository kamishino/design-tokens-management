# 🏭 SPECIFICATION: Pro File Explorer Sidebar

**ID:** 044
**Type:** SPEC
**Slug:** pro-file-explorer-sidebar
**Parent:** 044-S1-IDEA-pro-file-explorer-sidebar.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Figma <--> JSON <--> Frontend Project.
- **Core Painkiller:** Giải quyết sự bất tiện khi điều hướng qua hàng chục clients/projects bằng giao diện Tree View trực quan, phản ánh đúng 100% cấu trúc thư mục vật lý.

## 1. User Stories 👤

- **Story:** Là một Designer quản lý nhiều thương hiệu, tôi muốn duyệt qua các thư mục `Clients > Brands > Projects` theo dạng cây để nhanh chóng định vị project mình cần.
  - _Acceptance:_ Sidebar hiển thị cấu trúc phân cấp, hỗ trợ đóng/mở folder.
- **Story:** Là một Technical Developer, tôi muốn chuyển đổi giữa vùng làm việc "Global Primitives" và "Client Projects" mà không bị lẫn lộn dữ liệu.
  - _Acceptance:_ Có Tab switcher ở trên cùng Sidebar để thay đổi context của Tree View.
- **Story:** Là một người dùng thường xuyên, tôi muốn hệ thống nhớ những thư mục tôi đã mở để không phải thao tác lại sau khi refresh trang.
  - _Acceptance:_ Trạng thái `expandedNodes` được lưu vào `localStorage`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// Define the structure of a node in the File Tree
export interface FileNode {
  id: string;           // Unique path or ID
  name: string;         // Display name
  type: 'folder' | 'file';
  kind?: 'global' | 'client'; // Context type
  fullPath: string;     // Physical path for token loading
  children?: FileNode[]; // Nested nodes if type is folder
  isOpen?: boolean;     // UI state
  isActive?: boolean;   // Selected state
}

// Sidebar State Schema
export interface SidebarState {
  context: 'global' | 'projects';
  expandedPaths: string[];
  activePath: string | null;
}
```

## 3. API Signatures & Interfaces 🔌

### 3.1 Data Utilities
- **`mapManifestToTree(manifest: Manifest, context: string): FileNode[]`**: Chuyển đổi dữ liệu phẳng từ `manifest.json` thành mảng `FileNode` phân cấp dựa trên chuỗi `path`.
- **`generateGlobalTree(): FileNode[]`**: Tạo cấu trúc cây cho thư mục `tokens/global` (alias, base, generated).

### 3.2 UI Components
- **`FileExplorer(props: { context: string, onSelect: (path: string) => void })`**: Component chính quản lý cây thư mục.
- **`FileTreeNode(props: { node: FileNode, depth: number, onToggle: (id: string) => void, onSelect: (path: string) => void })`**: Component đệ quy hiển thị từng dòng trong Tree.

## 4. Business Logic & Workflows 🧠

1.  **Path Parsing Logic:**
    - Duyệt qua danh sách projects trong manifest.
    - Với mỗi project path (ví dụ: `brand-a/app-1/variables.css`), tách thành các mảng `['brand-a', 'app-1', 'variables.css']`.
    - Xây dựng cây bằng cách lồng ghép các folder nếu chưa tồn tại.
2.  **Navigation Workflow:**
    - Click vào Folder → Đảo ngược trạng thái trong `expandedPaths`.
    - Click vào File → Cập nhật `activePath` và gọi callback `onProjectChange` của `TokenViewer`.
3.  **Persistence Workflow:**
    - Mỗi khi `expandedPaths` thay đổi → Serialize và lưu vào `localStorage.setItem('sidebar_expanded_nodes', ...)`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `mapManifestToTree` với 2 project cùng brand phải gộp chung vào 1 folder node của brand đó.
- **TC-2:** Click vào file node phải trả về đúng `fullPath` để Viewer có thể load CSS/JSON.
- **TC-3:** Chuyển tab context từ "Projects" sang "Global" phải làm trống cây cũ và render cây mới ngay lập tức.

### Assertion Strategy
- Unit tests cho utility `mapManifestToTree` bằng Vitest.
- Smoke test: Kiểm tra xem các icon `LuFolder` và `LuFile` có hiển thị đúng theo loại node không.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** "VS Code Minimalist".
- **Key Elements:**
    - **Sidebar Width:** Cố định 260px, hỗ trợ resize (optional).
    - **Typography:** Kích thước chữ nhỏ (12px - 13px) để hiển thị nhiều thông tin.
    - **Icons:** Sử dụng `LuFolder`, `LuFolderOpen`, `LuFileJson`, `LuFileCode`.
    - **Visual Feedback:** Dòng đang chọn có background màu nhẹ (ví dụ `blue.50`) và thanh border-left mảnh.

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Cần thay đổi layout từ `VStack` trung tâm sang `HStack` (Sidebar + Main).
- **`manifest.json`**: Nguồn dữ liệu chính cho cây thư mục.
- **`useTokenLoader`**: Hook này sẽ nhận path từ Sidebar để fetch dữ liệu.

## 7. Non-Goals & Constraints ⛔

- Không hỗ trợ tạo/xóa/đổi tên file trực tiếp từ Sidebar (chỉ Read-only explorer).
- Không hỗ trợ tìm kiếm (Search) bên trong cây thư mục trong task này.
- **Constraint:** Sidebar phải xử lý được ít nhất 5 cấp thư mục lồng nhau mà không bị vỡ layout.

## 8. Open Questions ❓

- Có nên hiển thị các file `.json` thô hay chỉ hiển thị "Project Node" (thư mục chứa variables)?
- Folder có nên tự động mở (auto-expand) khi chỉ có 1 con duy nhất không?

---
