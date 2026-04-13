# 🔨 BUILD PLAN: High-Fidelity Master Inspector

**ID:** 051
**Type:** BUILD
**Slug:** hi-fi-master-inspector
**Parent:** 051-S2-SPEC-hi-fi-master-inspector.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/TokenViewer.tsx`: Đang dùng một `AccordionRoot` bọc cả 2 nhóm. Cần tách ra.
  - `src/components/docs/TokenTable.tsx`: `RootValueTooltip` hiện tại đang render `Tooltip.Content` trong flow thông thường.
- **Key Discovery:** Chakra UI v3 cung cấp sẵn `<Portal>` và các props `positioning` cho Tooltip, giúp việc chuyển sang Absolute trở nên đơn giản và chuẩn mực.
- **Side-Effect Risk:** **Low** - Chủ yếu là cấu trúc layout và styling.

### 🧪 TDD Requirement

- **Status:** Not Required (Visual/CSS logic only).

---

## 🎯 RISK & STRATEGY

### Risk Score: 6/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 2 - Thay đổi cấu trúc bọc (wrappers).
- **Blast Radius:** 4 - Ảnh hưởng đến toàn bộ vùng hiển thị của Viewer.

### ⚡ Execution Strategy

- **Phase 1:** Tách biệt layout trong `TokenViewer.tsx` thành 2 khối vật lý.
- **Phase 2:** Nâng cấp `RootValueTooltip` sử dụng `Portal` để đạt tiêu chuẩn Absolute Floating.
- **Phase 3:** Tối ưu hóa UI/UX (headers, spacing, indicators).

---

## 🔨 Implementation Task List

### Phase 1: Layout Partitioning 🏗️

- [ ] **Task 1.1: Refactor TokenViewer Layout**
  - **Goal:** Physically separate Semantic and Foundation sections.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Loại bỏ `AccordionRoot` bao quanh toàn bộ.
    - Tạo 2 khối `VStack` hoặc `Box` riêng biệt.
    - Thêm tiêu đề lớn cho từng khối để tạo cảm giác "Master Sections".

### Phase 2: High-Fidelity Tooltips 🎨

- [ ] **Task 2.1: Upgrade RootValueTooltip with Portal**
  - **Goal:** Prevent row expansion and layout shifts.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Bọc `Tooltip.Content` bằng `<Portal>`.
    - Thêm `bg="gray.900"` và shadow mạnh cho tooltip.
    - Đảm bảo tooltip không làm tăng kích thước `<td>`.

### Phase 3: Visual Polish ✨

- [ ] **Task 3.1: Add Sticky Master Headers**
  - **Goal:** Keep context visible while scrolling.
  - **Action:** Cho phép tiêu đề nhóm ("SEMANTIC", "FOUNDATION") luôn dính ở trên khi người dùng cuộn qua danh sách tokens dài.

### Phase 4: Quality Gate ✨

- [ ] **Task 4.0: Execute Validation Loop**
- [ ] **Task 4.1: Git Commit**
