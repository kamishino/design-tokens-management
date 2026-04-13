# 🏭 SPECIFICATION: Ordered Root Inspector

**ID:** 049
**Type:** SPEC
**Slug:** ordered-root-inspector
**Parent:** 049-S1-IDEA-ordered-root-inspector.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with high-fidelity inspection tools.
- **Core Painkiller:** Khôi phục trật tự hiển thị và cung cấp khả năng xem giá trị gốc tức thời khi hover.

## 1. User Stories 👤

- **Story:** As a Designer, I want the token list to follow the same order as my JSON file so that I can easily navigate through my scales (e.g. 50 to 900).
  - _Acceptance:_ Tokens are displayed in declaration order without alphabetical sorting.
- **Story:** As a Developer, I want to hover over a reference and see the actual hex/value so I don't have to navigate back and forth.
  - _Acceptance:_ A tooltip shows the final resolved value + visual swatch.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// Updated TokenDoc
export interface TokenDoc {
  // ... existing fields
  resolvedValue?: any;    // The final terminal value (e.g. "#ffffff")
  resolvedType?: string;  // The type of the terminal value
}

// Flat Category Structure
export interface FlatFileCategory {
  id: string;
  title: string;
  tokens: TokenDoc[]; // Simple ordered list, no sub-categories
  totalCount: number;
}
```

## 3. API Signatures & Interfaces 🔌

- **Utility:** `resolveTerminalValue(token: TokenDoc, tokenMap: Map<string, TokenDoc>): any`
- **Utility:** `groupTokensByFileFlat(tokens: TokenDoc[], search?: string): FlatFileCategory[]`
- **Component:** `RootValueTooltip(props: { token: TokenDoc, children: ReactNode })`

## 4. Business Logic & Workflows 🧠

1.  **Terminal Value Resolution:**
    - Hàm sẽ kiểm tra `token.references`.
    - Nếu có tham chiếu -> Tìm token cha trong `tokenMap`.
    - Gọi đệ quy cho đến khi tìm thấy token không còn tham chiếu.
    - Lưu kết quả vào `token.resolvedValue`.
2.  **Order Preservation:**
    - Trong `token-parser.ts`, `parseTokensToDocs` sử dụng `for...in` đảm bảo thứ tự JSON.
    - `groupTokensByFileFlat` sẽ duy trì thứ tự này bằng cách `push` vào mảng mà không gọi `.sort()`.
3.  **UI Tooltip:**
    - Sử dụng `Tooltip` của Chakra UI với `openDelay={400}`.
    - Render `HStack` bên trong tooltip: `<Box bg={resolvedValue} /> <Text>{resolvedValue}</Text>`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `color.alias` -> `color.brand` -> `color.blue.500` (#0000ff). `resolvedValue` của `color.alias` phải là `#0000ff`.
- **TC-2:** Grouping một manifest có 10 tokens khai báo ngẫu nhiên phải trả về mảng 10 tokens đúng thứ tự đó.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Minimalist, technical.
- **Key Elements:**
    - **Tooltip:** Nền tối (`gray.800`), chữ trắng, font `Space Mono`.
    - **No Subheaders:** Loại bỏ các Heading phụ (Typography, Colors...) bên trong Accordion để tăng diện tích hiển thị.

## 6. Integration Points 🔗

- **`token-graph.ts`**: Nơi tính toán `resolvedValue`.
- **`token-grouping.ts`**: Nâng cấp lên mode "Flat & Ordered".
- **`TokenTable.tsx`**: Nhúng `RootValueTooltip`.
