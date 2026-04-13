# 🔨 BUILD PLAN: Fix Viewer Display & Consolidated Tables

**ID:** 052
**Type:** BUILD
**Slug:** fix-viewer-display-consolidated-tables
**Parent:** 052-S2-SPEC-fix-viewer-display-consolidated-tables.md
**Status:** IN-PROGRESS

---

## 📋 Legacy Code Analysis (Lock 3)

### 🔍 Reconnaissance Report

- **Files Analyzed:**
  - `src/components/docs/TokenTable.tsx`: Nơi render Swatch và Tooltip.
  - `src/components/TokenViewer.tsx`: Nơi thực hiện chia nhóm Master.
- **Key Discovery:** Hiện tại `TokenViewer` gọi `CategoryAccordion` lồng bên trong `MasterSection`. Để có "2 bảng", chúng ta cần thay `CategoryAccordion` bằng `TokenTable` trực tiếp và truyền mảng tokens đã được làm phẳng.
- **Side-Effect Risk:** **Low** - Việc gộp bảng giúp giao diện đơn giản hơn và giảm bớt các DOM nodes thừa của Accordion.

### 🧪 TDD Requirement

- **Status:** Not Required (UI/Display logic only).

---

## 🎯 RISK & STRATEGY

### Risk Score: 8/30 (LOW)

- **Data Loss Risk:** 0
- **Breaking Changes:** 4 - Xóa bỏ `CategoryAccordion` khỏi Token Viewer chính (vẫn giữ file cho các mục đích khác).
- **Blast Radius:** 6 - Ảnh hưởng đến toàn bộ giao diện bảng hiển thị.

### ⚡ Execution Strategy

- **Phase 1:** Sửa logic Swatch và Tooltip trong `TokenTable.tsx`.
- **Phase 2:** Triển khai logic flatten dữ liệu trong `TokenViewer.tsx`.
- **Phase 3:** Thay đổi layout `MasterSection` để hiển thị bảng phẳng duy nhất.

---

## 🔨 Implementation Task List

### Phase 1: Fix Visual Components 🎨

- [ ] **Task 1.1: Fix Swatch Logic**
  - **Goal:** Support color visualization for Alias tokens.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - `bgValue = (token.type === 'color') ? (token.resolvedValue || token.value) : 'transparent'`.
- [ ] **Task 1.2: Fix Tooltip Scrolling & Sizing**
  - **Goal:** Smooth absolute hover experience.
  - **Files:** `src/components/docs/TokenTable.tsx`
  - **Action:** 
    - Xóa `overflow` ẩn trên Table Cell nếu cần.
    - Cấu hình `Tooltip.Content` với `max-w="300px"`, `overflow="visible"`.

### Phase 2: Consolidated Layout 🏗️

- [ ] **Task 2.1: Implement Data Flattening**
  - **Goal:** Group all tokens by master category.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - `semanticTokens = semanticCats.flatMap(c => c.tokens)`.
    - `foundationTokens = foundationCats.flatMap(c => c.tokens)`.
- [ ] **Task 2.2: Refactor MasterSection**
  - **Goal:** Render a single table per section.
  - **Files:** `src/components/TokenViewer.tsx`
  - **Action:** 
    - Loại bỏ `CategoryAccordion` bên trong `MasterSection`.
    - Gọi `<TokenTable tokens={...} onJump={handleJump} showSource={true} />`.

### Phase 3: Quality Gate ✨

- [ ] **Task 3.0: Execute Validation Loop**
- [ ] **Task 3.1: Git Commit**
