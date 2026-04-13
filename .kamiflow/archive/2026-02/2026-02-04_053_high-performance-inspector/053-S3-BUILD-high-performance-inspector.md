# 🔨 BUILD PLAN: High-Performance Inspector

**ID:** 053
**Type:** BUILD
**Slug:** high-performance-inspector
**Parent:** 053-S2-SPEC-high-performance-inspector.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Đang quản lý state `expandedMaster` và `openItems`.
  - `src/components/docs/TokenTable.tsx`: Chứa `RootValueTooltip` - nguồn gốc gây lag.
- **Key Discovery:** Chúng ta có thể dùng `Popover` Singleton để thay thế Tooltip. Việc tách layout trong Focus Mode yêu cầu thay đổi logic `semanticTokens/foundationTokens` một chút.
- **Side-Effect Risk:** **Low** - Chủ yếu là chuyển dịch state và refactor UI components.

### 🧪 TDD Requirement

- **Status:** Not Required (UI/Performance optimization).

---

## 🎯 RISK & STRATEGY

### Risk Score: 10/30 (LOW-MEDIUM)

- **Data Loss Risk:** 0
- **Breaking Changes:** 4 - Refactor props của `TokenTable`.
- **Blast Radius:** 8 - Ảnh hưởng đến toàn bộ hiệu năng của Token Viewer.

### ⚡ Execution Strategy

- **Phase 1:** Triển khai Hover Singleton trong `TokenTable` và `TokenViewer`.
- **Phase 2:** Refactor `TokenViewer` để thực hiện Strict Focus Mode.
- **Phase 3:** Nâng cấp Jump logic hỗ trợ đối chiếu (Dual-Expand).

---

## 🔨 Implementation Task List

### Phase 1: Performance (Singleton) 🧱

- [ ] **Task 1.1: Refactor TokenTable Tooltips**
  - **Goal:** Remove per-row portals.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Xóa `RootValueTooltip`.
    - Thêm `onHover` callback cho mỗi hàng.
- [ ] **Task 1.2: Implement Global Overlay in TokenViewer**
  - **Goal:** Provide one single inspector UI.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Thêm state `activeHover`.
    - Render 1 Popover duy nhất bọc quanh workspace.

### Phase 2: Logic (Strict Focus) 🧠

- [ ] **Task 2.1: Implement Strict Focus Filter**
  - **Goal:** Render only requested file.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Nếu `isJsonFocus`, bỏ qua `MasterSection` và render 1 Table duy nhất với `displayCategories.flatMap`.

### Phase 3: Navigation (Dual-Expand) 🚀

- [ ] **Task 3.1: Upgrade handleJump**
  - **Goal:** Compare Alias vs Base side-by-side.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Thay vì nhảy context, hãy: `setExpandedMaster(prev => [...prev, 'foundation'])` + `onProjectChange(sourceFile)` (nếu cần) + scroll.

### Phase 4: Quality Gate ✨

- [ ] **Task 4.0: Execute Validation Loop**
- [ ] **Task 4.1: Git Commit**
