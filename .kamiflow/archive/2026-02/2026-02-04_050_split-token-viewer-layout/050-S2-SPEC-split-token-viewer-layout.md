# 🏭 SPECIFICATION: Split Token Viewer Layout

**ID:** 050
**Type:** SPEC
**Slug:** split-token-viewer-layout
**Parent:** 050-S1-IDEA-split-token-viewer-layout.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with optimized visual hierarchy.
- **Core Painkiller:** Khắc phục sự quá tải thông tin bằng cách tách bạch lớp "Nền tảng" (Base) và lớp "Ứng dụng" (Semantic).

## 1. User Stories 👤

- **Story:** As a Designer, I want to see my semantic aliases at the top of the viewer so I can quickly validate brand-level decisions.
  - _Acceptance:_ Alias and Project tokens appear in the first master group.
- **Story:** As a Technical User, I want to be able to hide the massive base primitives list when I'm focused on project overrides.
  - _Acceptance:_ The "Foundation" section is collapsible and can be defaulted to collapsed or expanded independently.
- **Story:** As a Developer, I want to compare a semantic token with its base primitive side-by-side.
  - _Acceptance:_ Both master sections can be expanded at the same time.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// Define Master Group Identifiers
export type TokenMasterGroup = 'semantic' | 'foundation';

export interface GroupedCategories {
  semantic: FileCategory[];
  foundation: FileCategory[];
}

// Master Layout State
export interface MasterLayoutState {
  expandedGroups: TokenMasterGroup[];
}
```

## 3. API Signatures & Interfaces 🔌

- **Utility:** `partitionCategories(categories: FileCategory[]): GroupedCategories`
- **Component:** `MasterGroupHeader(props: { id: TokenMasterGroup, title: string, count: number, colorScheme: string })`

## 4. Business Logic & Workflows 🧠

1.  **Categorization Logic:**
    - Duyệt qua `displayCategories`.
    - Một category thuộc về **foundation** nếu: `id` chứa `'global/base'`.
    - Ngược lại, nó thuộc về **semantic** (bao gồm `global/alias` và các project paths).
2.  **State Management:**
    - Sử dụng `useState<string[]>(['semantic', 'foundation'])` để quản lý việc đóng mở 2 khối lớn.
    - Đồng bộ với `localStorage` để ghi nhớ tùy chọn người dùng.
3.  **Rendering Workflow:**
    - Render khối Semantic trước.
    - Render khối Foundation sau.
    - Mỗi khối sử dụng `CategoryAccordion` bên trong để hiển thị các file.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `global/base/colors.json` phải nằm trong nhóm `foundation`.
- **TC-2:** `global/alias/typography.json` phải nằm trong nhóm `semantic`.
- **TC-3:** Một file project như `brand-a/app-1/variables.css` phải nằm trong nhóm `semantic`.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional, Structured, High Visual Hierarchy.
- **Key Elements:**
    - **Master Headers:** Sử dụng font chữ lớn hơn một chút, nền màu nhạt (blue.50 cho semantic, gray.50 cho foundation).
    - **Badges:** Hiển thị tổng số file trong từng nhóm.
    - **Spacing:** Có khoảng cách rõ ràng (gap) giữa 2 khối lớn.

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Nơi thực hiện logic chia tách.
- **`CategoryAccordion.tsx`**: Vẫn dùng để render nội dung bên trong từng nhóm.

## 7. Non-Goals & Constraints ⛔

- Không thay đổi cách `globalTokens` được nạp (chỉ thay đổi cách trình bày).
- **Constraint:** Phải đảm bảo logic "Focus Mode" (Task 047) vẫn hoạt động đúng bên trong các nhóm này.
