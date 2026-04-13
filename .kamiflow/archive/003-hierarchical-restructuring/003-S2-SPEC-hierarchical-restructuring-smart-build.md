# 🏭 SPECIFICATION: Hierarchical Restructuring & Smart Build

**ID:** 003
**Type:** SPEC
**Slug:** hierarchical-restructuring-smart-build
**Parent:** 003-S1-IDEA-hierarchical-restructuring-smart-build.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with a 3-Level Architecture: Projects/Brands < Clients < Global.
- **Core Painkiller:** Manual, flat management of tokens makes it difficult to maintain inheritance and automate builds for specific project targets.

## 1. User Stories 👤

- **Story:** As a **System Administrator**, I want to **organize token files into a nested directory structure** so that the physical location reflects the logical inheritance (Client -> Project).
  - _Acceptance:_ Thư mục `tokens/clients/brand-a/projects/app-1` chứa các file ghi đè cụ thể cho app-1.
- **Story:** As a **DevOps Engineer**, I want a **Smart Build script** that automatically resolves the lineage of a project so that I don't have to manually configure include/exclude patterns.
  - _Acceptance:_ Chạy build cho một project sẽ tự động gom file từ `global`, sau đó đến thư mục cha (Client), cuối cùng là thư mục hiện tại (Project).
- **Story:** As a **Developer**, I want to **specify the target project via CLI** so that I can generate specific CSS artifacts for different applications.
  - _Acceptance:_ Lệnh `npm run build:tokens --project=brand-a/app-1` sinh ra file `src/assets/brand-a/app-1/variables.css`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// 1. Project Lineage Model
export interface ProjectLineage {
  clientId: string;
  projectId: string;
  paths: {
    global: string[];   // e.g., ["tokens/global/**/*.json"]
    client: string[];   // e.g., ["tokens/clients/brand-a/*.json", "tokens/clients/brand-a/alias/*.json"]
    project: string[];  // e.g., ["tokens/clients/brand-a/projects/app-1/*.json"]
  };
}

// 2. Build Target Configuration
export interface BuildTarget {
  name: string;         // e.g., "brand-a/app-1"
  outputPath: string;   // e.g., "src/assets/brand-a/app-1/"
  files: string[];      // Resolved list of all JSON files to merge
}
```

## 3. API Signatures & Interfaces 🔌

- **Function:** `resolveLineage(projectPath: string): ProjectLineage`
  - *Input:* `"brand-a/app-1"`
  - *Logic:* Tách string thành client (`brand-a`) và project (`app-1`). Build mảng các glob patterns dựa trên folder structure.
- **Function:** `getBuildTargets(): string[]`
  - *Logic:* Quét thư mục `tokens/clients/` để tìm tất cả các cặp `client/project` hiện có.
- **Script:** `scripts/build-tokens.js`
  - *Argument:* `--project=client/project` (Optional, if missing, build all or default).

## 4. Business Logic & Workflows 🧠

1.  **Refactoring existing tokens:**
    - Di chuyển `tokens/client/brand-a.json` -> `tokens/clients/brand-a/theme.json`.
    - Di chuyển `tokens/project/app.json` -> `tokens/clients/brand-a/projects/app-1/overrides.json`.
    - Xóa các folder `tokens/client/` và `tokens/project/` cũ.

2.  **Lineage Resolution Logic:**
    - Style Dictionary `source` array cho project `brand-a/app-1` sẽ là:
      1.  `tokens/global/**/*.json` (Trọng số thấp nhất).
      2.  `tokens/clients/brand-a/*.json` (Ghi đè global).
      3.  `tokens/clients/brand-a/projects/app-1/*.json` (Trọng số cao nhất).

3.  **Build Execution:**
    - Nếu có flag `--project`, chỉ build project đó.
    - Nếu không có flag, build mặc định hoặc báo lỗi yêu cầu target.
    - Output sẽ được lưu vào `src/assets/tokens/[client]/[project]/variables.css`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1: Lineage Resolver:** Input `"brand-a/app-1"` -> Trả về đúng các đường dẫn `tokens/clients/brand-a/...` và `tokens/global/...`.
- **TC-2: Deep Override Check:**
    - Global: `primary: blue`
    - Client: `primary: red`
    - Project: `primary: green`
    - Output CSS: `--brandPrimary: green`.
- **TC-3: Missing Layer:** Chạy build cho một client chưa có project folder -> Vẫn phải build thành công bằng cách dùng layer Global + Client.

### Assertion Strategy
- **Unit Tests:** Viết test cho hàm `resolveLineage` trong `scripts/build-tokens.js` (hoặc tách ra module riêng).
- **Integration:** Chạy script build thực tế và kiểm tra nội dung file CSS sinh ra.

## 5. UI/UX Specifications 🎨

- **UI Dashboard Update:** Cần hỗ trợ chọn Project từ dropdown/sidebar để hiển thị đúng bộ token của project đó thay vì chỉ hiển thị Global như hiện tại.

## 6. Integration Points 🔗

- **Style Dictionary:** Cấu hình `source` động dựa trên lineage resolved.
- **Vite:** Cập nhật cách import CSS trong App để hỗ trợ đa project (ví dụ: dùng dynamic import hoặc chuyển đổi qua theme switcher).

## 7. Non-Goals & Constraints ⛔

- **Không hỗ trợ Nesting vô hạn:** Giới hạn ở 3 cấp (Global > Client > Project) để giữ sự đơn giản.
- **Không tự động tạo folder:** Người dùng phải tạo folder vật lý trước khi build.

## 8. Open Questions ❓

- Nếu một project có `themes/` riêng (ví dụ: Dark Mode riêng cho dự án seasonal), chúng ta nên xử lý layer này như thế nào trong Lineage?
    - *Decision:* `themes/` sẽ được quét ở mọi cấp và merge theo thứ tự inheritance tương tự.
