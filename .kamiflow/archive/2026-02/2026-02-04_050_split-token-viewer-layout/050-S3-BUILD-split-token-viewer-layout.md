# 🔨 BUILD PLAN: Split Token Viewer Layout

**ID:** 050
**Type:** BUILD
**Slug:** split-token-viewer-layout
**Parent:** 050-S2-SPEC-split-token-viewer-layout.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Đang render một danh sách `displayCategories` duy nhất.
  - `src/components/explorer/CategoryAccordion.tsx`: Chịu trách nhiệm render danh sách các file.
- **Key Discovery:** Chúng ta có thể tận dụng mảng `displayCategories` hiện có và chia nó làm hai dựa trên thuộc tính `id` của từng category.
- **Side-Effect Risk:** **Low** - Đây là một sự thay đổi về layout bọc bên ngoài, không ảnh hưởng đến logic nạp dữ liệu hay hiển thị token chi tiết.

### 🧪 TDD Requirement

- **Status:** Not Required (UI/Layout Logic only).

---

## 🎯 RISK & STRATEGY

### Risk Score: 6/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 2 - Thay đổi cấu trúc DOM bọc bên ngoài.
- **Blast Radius:** 4 - Ảnh hưởng đến toàn bộ vùng nội dung của Token Viewer.

### ⚡ Execution Strategy

- **Phase 1:** Triển khai logic phân vùng dữ liệu (Partitioning).
- **Phase 2:** Xây dựng Master Accordion UI.
- **Phase 3:** Đồng bộ trạng thái Expand/Collapse.

---

## 🔨 Implementation Task List

### Phase 1: Logic & Partitioning 🧠

- [ ] **Task 1.1: Implement partitionCategories logic**
  - **Goal:** Split tokens into Semantic and Foundation groups.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Tạo 2 biến phái sinh: `semanticCats` và `foundationCats`.
    - Logic: `cat.id.includes('base')` -> foundation, else -> semantic.

### Phase 2: UI Implementation 🎨

- [ ] **Task 2.1: Add Master Accordion Root**
  - **Goal:** Create the high-level grouping structure.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** Bọc phần render categories bằng một `AccordionRoot` mới với 2 items lớn.
- [ ] **Task 2.2: Refactor CategoryAccordion usage**
  - **Goal:** Render specific groups in each section.
  - **Action:** Gọi `CategoryAccordion` hai lần, mỗi lần truyền vào mảng đã lọc tương ứng.

### Phase 3: Quality Gate ✨

- [ ] **Task 3.0: Execute Validation Loop**
- [ ] **Task 3.1: Git Commit**
