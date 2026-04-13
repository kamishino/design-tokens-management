# 🔨 BUILD PLAN: Ordered Root Inspector

**ID:** 049
**Type:** BUILD
**Slug:** ordered-root-inspector
**Parent:** 049-S2-SPEC-ordered-root-inspector.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/utils/token-grouping.ts`: Hàm `groupTokensByFile` hiện tại đang tạo ra `subCategories` và thực hiện `sort`.
  - `src/utils/token-graph.ts`: Đồ thị đã sẵn sàng, chỉ cần hàm `resolveTerminalValue`.
  - `src/components/explorer/CategoryAccordion.tsx`: Cần cập nhật để xử lý cấu trúc "Flat" (không dùng subCategories).
- **Key Discovery:** Chúng ta có thể duy trì cả hai mode grouping hoặc đơn giản là chuyển hẳn sang mode Flat nếu người dùng ưu tiên tính thực dụng.
- **Side-Effect Risk:** **Low** - Việc thay đổi thứ tự hiển thị không ảnh hưởng đến logic nạp CSS hay Overrides.

### 🧪 TDD Requirement

- **Status:** Required
- **Reason:** Đảm bảo hàm đệ quy tìm giá trị gốc (`resolveTerminalValue`) không bị lặp vô tận và trả về đúng kết quả cuối cùng.

---

## 🎯 RISK & STRATEGY

### Risk Score: 8/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 2 - Thay đổi cấu trúc prop của `CategoryAccordion`.
- **Blast Radius:** 4 - Ảnh hưởng đến vùng hiển thị Tokens.

### ⚡ Execution Strategy

- **Phase 1:** Triển khai logic đệ quy tìm terminal value.
- **Phase 2:** Refactor grouping utility để bảo toàn thứ tự JSON.
- **Phase 3:** Xây dựng Tooltip UI và dọn dẹp Accordion headers.

---

## 🔨 Implementation Task List

### Phase 1: Deep Resolution 🧠

- [ ] **Task 1.1: Implement resolveTerminalValue**
  - **Goal:** Find the final non-reference value.
  - **Files:** `src/utils/token-graph.ts`
  - **TDD:** `src/utils/token-graph.test.ts`
  - **Action:** 
    - Duyệt ngược chuỗi `references` cho đến khi gặp value không phải `{...}`.
    - Cập nhật `enrichTokensWithLineage` để gán `resolvedValue`.

### Phase 2: Ordered Grouping 🧱

- [ ] **Task 2.1: Refactor groupTokensByFile**
  - **Goal:** Flat list, preserved order.
  - **Files:** `src/utils/token-grouping.ts`
  - **Action:** 
    - Tạo type `FileCategory` mới không có `subCategories`.
    - Loại bỏ tất cả các lệnh `.sort()`.

### Phase 3: UI Enhancement 🎨

- [ ] **Task 3.1: Implement RootValueTooltip**
  - **Goal:** Rich hover feedback.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** Bọc `token.rawValue` bằng `Tooltip` với `openDelay={400}`.
- [ ] **Task 3.2: Update Accordion Layout**
  - **Goal:** Remove subheaders.
  - **Files:** `src/components/explorer/CategoryAccordion.tsx`
  - **Action:** Render `TokenTable` trực tiếp bên dưới title file.

### Phase 4: Quality Gate ✨

- [ ] **Task 4.0: Execute Validation Loop**
- [ ] **Task 4.1: Git Commit**
