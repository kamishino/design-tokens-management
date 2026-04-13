# 🏭 SPECIFICATION: Token Intelligence Trace & Lineage

**ID:** 048
**Type:** SPEC
**Slug:** token-intelligence-trace-lineage
**Parent:** 048-S1-IDEA-token-intelligence-trace-lineage.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with intelligent navigation.
- **Core Painkiller:** Giải quyết việc "mù thông tin" về mối quan hệ giữa các tokens, biến danh sách tokens thành một đồ thị có thể truy vết.

## 1. User Stories 👤

- **Story:** As a Designer, I want to see the original reference (e.g. {color.blue.600}) of an alias token so I know its foundation.
  - _Acceptance:_ Every token displays its raw reference string if it exists.
- **Story:** As a Developer, I want to see which components or aliases will be affected if I change a primitive token.
  - _Acceptance:_ Tokens display a "Used By" badge with a list of dependent aliases.
- **Story:** As a User, I want to click a reference and be taken directly to its definition.
  - _Acceptance:_ Clicking a reference triggers a navigation event to the source file and scrolls to the specific token.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// Updated TokenDoc
export interface TokenDoc {
  id: string;
  name: string;
  path: string[];
  value: any;
  rawValue?: string;      // The raw {ref} string
  references?: string[];  // Array of upstream token IDs
  dependents?: string[];  // Array of downstream token IDs (computed)
  type: string;
  description?: string;
  cssVariable: string;
  jsPath: string;
  sourceFile: string;
}

// Global Dependency Graph
export interface TokenGraph {
  nodes: Map<string, TokenDoc>;
  edges: Array<{ from: string, to: string }>;
}
```

## 3. API Signatures & Interfaces 🔌

- **Parser:** `parseRawValue(val: any): { resolved: any, refs: string[] }`
- **Graph Utility:** `buildDependencyGraph(tokens: TokenDoc[]): TokenDoc[]` (Adds `dependents` to each doc)
- **Navigation:** `navigateToToken(tokenId: string): void`
- **Component:** `TokenLineageBadge(props: { token: TokenDoc })`

## 4. Business Logic & Workflows 🧠

1.  **Deep Parsing:**
    - Regex scan `$value` for `{category.path.name}`.
    - Resolve the referenced value from the global token list.
2.  **Reverse Mapping:**
    - Sau khi nạp tất cả tokens, duyệt qua `references` của từng token.
    - Tìm token "cha" và thêm ID của token hiện tại vào mảng `dependents` của cha.
3.  **Cross-File Navigation:**
    - Map `tokenId` (e.g. `color.blue.600`) back to its `sourceFile` (e.g. `base/colors.json`).
    - Gọi `onProjectChange(sourceFile)` và chuyển tab Sidebar nếu cần.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `buildDependencyGraph` phải tìm thấy `text.primary` trong danh sách `dependents` của `color.neutral.900`.
- **TC-2:** Điều hướng đến một token ở file khác phải mở đúng thư mục Sidebar.
- **TC-3:** Circular reference (A -> B, B -> A) không được làm treo ứng dụng.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional, Data-dense, Interactive.
- **Key Elements:**
    - **Ref Label:** Hiển thị dưới Token Name với màu `blue.500`, font `Space Mono`, size `10px`.
    - **Lineage Popover:** Danh sách dọc phân cấp các token liên quan.
    - **Highlight:** Dòng token được nhảy tới sẽ nháy vàng nhạt (bg animation) trong 2 giây.

## 6. Integration Points 🔗

- **`useGlobalTokens`**: Nơi thực hiện `buildDependencyGraph`.
- **`TokenTable`**: Hiển thị thông tin mới.
- **`FileExplorer`**: Cần hỗ trợ `expandToPath(path)` để phục vụ điều hướng.
