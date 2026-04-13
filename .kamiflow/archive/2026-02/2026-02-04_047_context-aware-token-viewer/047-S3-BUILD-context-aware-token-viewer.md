# 🔨 BUILD PLAN: Context-Aware Token Viewer

**ID:** 047
**Type:** BUILD
**Slug:** context-aware-token-viewer
**Parent:** 047-S2-SPEC-context-aware-token-viewer.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Đang render `categories` trực tiếp.
  - `src/utils/token-grouping.ts`: Định nghĩa mảng `categories`.
- **Key Discovery:** Chúng ta chỉ cần can thiệp vào cách `displayCategories` được tính toán dựa trên `selectedProject`.
- **Side-Effect Risk:** **Low** - Chỉ là thay đổi UI logic, không ảnh hưởng đến state gốc.

### 🧪 TDD Requirement

- **Status:** Not Required (Visual/UI Logic only).

---

## 🎯 RISK & STRATEGY

### Risk Score: 6/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 2 - Thay đổi hành vi hiển thị.
- **Blast Radius:** 4 - Ảnh hưởng đến vùng hiển thị Tokens.

### ⚡ Execution Strategy

- **Phase 1:** Triển khai logic filter thông minh.
- **Phase 2:** Xây dựng Focus Header UI.
- **Phase 3:** Đồng bộ Reset action.

---

## 🔨 Implementation Task List

### Phase 1: Logic & Filtering 🧠

- [ ] **Task 1.1: Implement Smart Filtering in TokenViewer**
  - **Goal:** Filter categories based on sidebar selection.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Tạo `displayCategories` using `useMemo`.
    - Logic: `const isJson = selectedProject.endsWith('.json');`
    - Filter: `categories.filter(c => isJson ? selectedProject.includes(c.id) : true)`.

### Phase 2: UI Components 🎨

- [ ] **Task 2.1: Add Focus Header**
  - **Goal:** Provide feedback when focusing on a file.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Anchor:** Trước `CategoryAccordion`.
  - **Action:** Hiển thị Banner nhỏ với tên file và nút reset nếu `selectedProject` là JSON.

### Phase 3: Quality Gate ✨

- [ ] **Task 3.0: Execute Validation Loop**
- [ ] **Task 3.1: Git Commit**
