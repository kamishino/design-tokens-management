# 🔨 BUILD PLAN: Token Intelligence Trace & Lineage

**ID:** 048
**Type:** BUILD
**Slug:** token-intelligence-trace-lineage
**Parent:** 048-S2-SPEC-token-intelligence-trace-lineage.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/utils/token-parser.ts`: Cần cập nhật hàm `parseTokensToDocs`.
  - `src/hooks/useGlobalTokens.ts`: Cần thêm bước post-processing xây dựng đồ thị.
  - `src/components/docs/TokenTable.tsx`: Cần chèn cột Lineage.
- **Key Discovery:** Chúng ta đã có `TokenDoc` interface ổn định, việc mở rộng thêm optional fields sẽ không phá vỡ logic hiện tại.
- **Side-Effect Risk:** **Medium** - Việc tìm kiếm ngược (reverse lookup) trên mảng lớn có thể ảnh hưởng đến startup time nếu không tối ưu.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Logic graph mapping là phần xương sống của tính năng này và rất dễ sai sót (đặc biệt là đệ quy), cần kiểm chứng bằng unit test trước.

---

## 🎯 RISK & STRATEGY

### Risk Score: 12/30 (MEDIUM)

- **Data Loss Risk:** 0
- **Breaking Changes:** 4 - Cập nhật interface `TokenDoc`.
- **Blast Radius:** 8 - Ảnh hưởng đến toàn bộ giao diện bảng Tokens.

### ⚡ Execution Strategy

- **Phase 1:** Nâng cấp Parser và Graph Utility (Core Logic).
- **Phase 2:** Cập nhật UI TokenTable và Lineage components.
- **Phase 3:** Triển khai Smart Navigation (Jump logic).

---

## 🔨 Implementation Task List

### Phase 1: Core Intelligence 🧱

- [ ] **Task 1.1: Upgrade TokenDoc & Parser**
  - **Goal:** Extract raw reference values during JSON parsing.
  - **Files:** `src/utils/token-parser.ts`
  - **Action:** 
    - Regex scan for `{...}` in `$value`.
    - Populate `rawValue` and `references[]`.
- [ ] **Task 1.2: Implement Graph Builder Utility**
  - **Goal:** Link tokens together for forward/reverse lookup.
  - **Files:** `src/utils/token-graph.ts` (New)
  - **TDD:** `src/utils/token-graph.test.ts`
  - **Action:** Viết hàm `enrichTokensWithLineage(tokens: TokenDoc[])`.

### Phase 2: User Interface 🎨

- [ ] **Task 2.1: Update TokenTable Layout**
  - **Goal:** Display reference and lineage information.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Chèn text `rawValue` dưới Token Name.
    - Thêm cột "Lineage" với Badge số lượng dependents.
- [ ] **Task 2.2: Create LineagePopover Component**
  - **Goal:** Drill down into token relationships.
  - **Files:** `src/components/docs/LineagePopover.tsx` (New)

### Phase 3: Smart Navigation 🚀

- [ ] **Task 3.1: Implement Jump-to-Token Logic**
  - **Goal:** Cross-file navigation and highlighting.
  - **Files:** `src/components/TokenViewer.tsx`, `src/hooks/useTokenLoader.ts`
  - **Action:** 
    - Xử lý click event trên Reference string.
    - Implement `scrollToId` utility.

### Phase 4: Quality Gate ✨

- [ ] **Task 4.0: Execute Validation Loop**
- [ ] **Task 4.1: Git Commit**
