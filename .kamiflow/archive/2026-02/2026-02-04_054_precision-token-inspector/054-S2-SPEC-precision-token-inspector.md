# 🏭 SPECIFICATION: Precision Token Inspector

**ID:** 054
**Type:** SPEC
**Slug:** precision-token-inspector
**Parent:** 054-S1-IDEA-precision-token-inspector.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with accurate deep resolution.
- **Core Painkiller:** Nạp đủ dữ liệu Primitives (bao gồm cả generated) và nâng cấp trải nghiệm tương tác với Tooltip.

## 1. User Stories 👤

- **Story:** As a Designer, I want every reference, including generated scales, to resolve to its final value so I can understand the system's math.
  - _Acceptance:_ `{font.size.scale.x}` successfully shows the root value (e.g. 16px).
- **Story:** As a Developer, I want to hover over a token and have the information follow my mouse for better focus.
  - _Acceptance:_ Tooltip position updates based on `mouseX` and `mouseY`.
- **Story:** As a User, I want to quickly copy the final value of a token without digging through source files.
  - _Acceptance:_ A "Copy" button appears in the tooltip and works as expected.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
// 1. Extended Mouse State
export interface MousePosition {
  x: number;
  y: number;
}

// 2. Updated Hover State in TokenViewer
export interface EnhancedHoverState {
  token: TokenDoc | null;
  pos: MousePosition | null;
}

// 3. Data Loading Expansion
// Files to add to useGlobalTokens:
// - /tokens/global/generated/typography-scale.json
```

## 3. API Signatures & Interfaces 🔌

- **Hook:** `useGlobalTokens()` - Cập nhật danh sách fetch files.
- **Component:** `InspectorOverlay(props: { token: TokenDoc, pos: MousePosition })`
- **Utility:** `copyToClipboard(text: string): Promise<boolean>`

## 4. Business Logic & Workflows 🧠

1.  **Exhaustive Data Fetching:**
    - Cập nhật `allFiles` array trong `useGlobalTokens.ts`.
    - Thêm wildcard hoặc danh sách cụ thể các file trong `tokens/global/generated/`.
2.  **Mouse Tracking Logic:**
    - `TokenTable` row `onMouseMove` -> Dispatch tọa độ `clientX`, `clientY`.
    - Sử dụng `RequestAnimationFrame` để tối ưu hiệu năng (không render quá 60fps).
3.  **Floating UI Logic:**
    - `InspectorOverlay` sử dụng `position: fixed`.
    - Tính toán offset (ví dụ: `x + 15`, `y - 15`) để tránh tooltip đè lên con trỏ.
4.  **Copy-to-Clipboard Flow:**
    - Khi click nút Copy -> Resolve terminal value -> Write to clipboard -> Show success state (toast).

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** Kiểm tra xem `useGlobalTokens` có thực sự fetch file `typography-scale.json` không (Network mock).
- **TC-2:** Tọa độ Tooltip phải thay đổi khi di chuyển chuột trong vùng Table.
- **TC-3:** Root value của `{font.size.scale.0}` phải là chính xác `"16px"`.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Responsive, Utility-focused.
- **Key Elements:**
    - **Follow Speed:** Tức thời (Instant).
    - **Copy Button:** Icon `LuCopy` nhỏ gọn, đổi sang `LuCheck` trong 1 giây sau khi nhấn.
    - **Overlay Styling:** Giữ nguyên tone tối (`gray.900`) nhưng thêm border sáng màu để nổi bật trên nền trắng.

## 6. Integration Points 🔗

- **`useGlobalTokens.ts`**: Nguồn dữ liệu.
- **`TokenViewer.tsx`**: Quản lý tọa độ chuột.
- **`TokenTable.tsx`**: Kích hoạt sự kiện hover.
