# 🏭 SPECIFICATION: Fix Viewer Display & Consolidated Tables

**ID:** 052
**Type:** SPEC
**Slug:** fix-viewer-display-consolidated-tables
**Parent:** 052-S1-IDEA-fix-viewer-display-consolidated-tables.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with high-fidelity inspection tools.
- **Core Painkiller:** Sửa lỗi hiển thị Swatch/Tooltip và hợp nhất các bảng Token để tăng tính trực quan cho tầng Semantic và Foundation.

## 1. User Stories 👤

- **Story:** As a Designer, I want to see the actual color of my aliases (like text.primary) in the swatch cell so I can verify my semantic mapping at a glance.
  - _Acceptance:_ Swatches use `resolvedValue` instead of raw `value`.
- **Story:** As a Technical User, I want a single, continuous table for all my semantic tokens so I don't have to expand/collapse multiple file accordions.
  - _Acceptance:_ Tokens from different files in the same master group are flattened into one table.
- **Story:** As a User, I want tooltips to float cleanly without causing the table row to flicker or scroll.
  - _Acceptance:_ Tooltip styles are fixed to prevent overflow/scrollbars.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// Flattened Data Structure for TokenTable
export interface ConsolidatedGroup {
  id: string; // "semantic" | "foundation"
  tokens: TokenDoc[]; // All tokens from all files in this group, in order
}
```

## 3. API Signatures & Interfaces 🔌

- **Utility:** `flattenCategories(categories: FileCategory[]): TokenDoc[]`
- **Component:** `TokenTable(props: { tokens: TokenDoc[], onJump?: (id: string) => void, showSource?: boolean })`
  - _Refactor:_ Thêm cột "Source" nếu cần phân biệt file trong bảng phẳng.

## 4. Business Logic & Workflows 🧠

1.  **Resolved Swatch Logic:**
    - `bgValue = token.type === 'color' ? (token.resolvedValue || token.value) : 'transparent'`.
    - Điều này đảm bảo Alias hiện màu của Primitive mà nó tham chiếu tới.
2.  **Data Partitioning & Flattening:**
    - `semanticTokens = flattenCategories(displayCategories.filter(cat => !cat.id.includes('global/base')))`.
    - `foundationTokens = flattenCategories(displayCategories.filter(cat => cat.id.includes('global/base')))`.
3.  **Tooltip CSS Fix:**
    - Thiết lập `overflow: visible` cho `Table.Cell` và `Table.Row`.
    - Đảm bảo `Tooltip.Content` có `max-width` hợp lý và không có `max-height` gây scrollbar nội bộ trừ khi nội dung cực dài.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `token.value = "{color.blue.500}"`, `token.resolvedValue = "#3182ce"`. `TokenTable` swatch phải render màu `#3182ce`.
- **TC-2:** Hợp nhất 2 file JSON (5 tokens/file) phải trả về bảng có chính xác 10 tokens.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Solid, Stable, Professional.
- **Key Elements:**
    - **Single Table:** Loại bỏ viền và padding thừa của các accordion items bên trong Master Section.
    - **Source Badge:** Thêm một cột nhỏ hoặc badge ở cuối Token Name để chỉ ra file gốc (ví dụ: `[colors.json]`).

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Thực hiện logic flatten dữ liệu.
- **`TokenTable.tsx`**: Cập nhật logic Swatch và Tooltip.

## 7. Non-Goals & Constraints ⛔

- Không loại bỏ tính năng "Focus Mode" (Task 047).
- **Constraint:** Phải duy trì hiệu suất mượt mà khi render bảng phẳng có hàng trăm dòng (sử dụng virtualization nếu cần, nhưng hiện tại ưu tiên render chuẩn).
