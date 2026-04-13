# 🔨 BUILD PLAN: Precision Token Inspector

**ID:** 054
**Type:** BUILD
**Slug:** precision-token-inspector
**Parent:** 054-S2-SPEC-precision-token-inspector.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/hooks/useGlobalTokens.ts`: Hiện đang fetch `base` và `alias`. Cần thêm `generated`.
  - `src/components/TokenViewer.tsx`: Đang sử dụng `DOMRect` của hàng. Cần chuyển sang tọa độ chuột.
  - `src/components/docs/TokenTable.tsx`: Nơi kích hoạt `onHover`.
- **Key Discovery:** Chúng ta có thể dùng `useTokenLoader` hoặc một mảng hằng số để quản lý danh sách các file generated nhằm tăng tính bảo trì.
- **Side-Effect Risk:** **Low** - Nạp thêm file JSON chỉ làm tăng nhẹ bộ nhớ, không ảnh hưởng đến logic hiện tại.

### 🧪 TDD Requirement

- **Status:** Not Required (UI & Data Sync optimization).

---

## 🎯 RISK & STRATEGY

### Risk Score: 8/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 2 - Cập nhật prop signature của `onHover`.
- **Blast Radius:** 4 - Ảnh hưởng đến trải nghiệm hover toàn cục.

### ⚡ Execution Strategy

- **Phase 1:** Nạp đầy đủ dữ liệu từ thư mục `generated` (Core fix).
- **Phase 2:** Chuyển đổi logic tọa độ từ `Rect` sang `MousePos` (Performance & UX).
- **Phase 3:** Xây dựng tính năng Copy trong Tooltip (Utility).

---

## 🔨 Implementation Task List

### Phase 1: Data Expansion 🧱

- [ ] **Task 1.1: Load Generated Tokens**
  - **Goal:** Fix resolution for scales.
  - **Files:** `src/hooks/useGlobalTokens.ts`
  - **Action:** Thêm `/tokens/global/generated/typography-scale.json` vào danh sách fetch. Đảm bảo tên file được gán đúng để không bị trùng ID.

### Phase 2: Mouse-Relative Overlay 🧠

- [ ] **Task 2.1: Implement Mouse Tracking**
  - **Goal:** Enable mouse-follow tooltip.
  - **Files:** `src/components/TokenViewer.tsx`, `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Cập nhật `onHover` để gửi `{ x, y }`.
    - `TokenTable` row `onMouseMove` -> gọi `onHover`.
- [ ] **Task 2.2: Refactor InspectorOverlay**
  - **Goal:** Dynamic positioning.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** Thay đổi `top/left` của Overlay dựa trên `mousePos` thay vì `rect`.

### Phase 3: Utility (Copy) 🎨

- [ ] **Task 3.1: Add Copy Feature**
  - **Goal:** Direct clipboard access.
  - **Files:** `src/components/TokenViewer.tsx` (InspectorOverlay)
  - **Action:** 
    - Thêm nút Copy.
    - _Note:_ Overlay hiện tại có `pointerEvents="none"`. Cần thay đổi thành `pointer-events: auto` cho nút bấm nhưng giữ `none` cho vùng xung quanh để không chặn click vào bảng.

### Phase 4: Quality Gate ✨

- [ ] **Task 4.0: Execute Validation Loop**
- [ ] **Task 4.1: Git Commit**
