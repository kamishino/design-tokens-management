# 🏭 SPECIFICATION: Upgrade Design Studio Vivid Examples

**ID:** 043
**Type:** SPEC
**Slug:** upgrade-design-studio-vivid
**Parent:** 043-S1-IDEA-upgrade-design-studio-vivid.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens. Figma <--> JSON <--> Frontend Project.
- **Core Painkiller:** Biến Design Studio từ một công cụ xem trước tĩnh thành môi trường demo "High-Fidelity" sinh động, giúp thuyết phục khách hàng về giá trị của hệ thống Design Tokens.

## 1. User Stories 👤

- **Story:** Là một Technical Co-Founder, tôi muốn các mẫu ví dụ trong Studio sử dụng dữ liệu giả lập ngẫu nhiên (Faker) mỗi khi reload để kiểm tra khả năng thích ứng của layout với các độ dài nội dung khác nhau.
  - _Acceptance:_ Tên sản phẩm, mô tả, giá cả và số liệu Dashboard thay đổi ngẫu nhiên khi người dùng chuyển đổi template hoặc refresh.
- **Story:** Là một Designer, tôi muốn xem một mẫu **E-commerce Product Detail** hoàn chỉnh để kiểm tra cách các tokens (màu sắc, bo góc, spacing) hoạt động trong một ngữ cảnh bán lẻ phức tạp.
  - _Acceptance:_ Mẫu mới có đầy đủ thư viện ảnh, thông tin giá, badge giảm giá và bộ chọn biến thể (Size/Color).
- **Story:** Là một UI Developer, tôi muốn áp dụng các hiệu ứng thị giác hiện đại (Glassmorphism, Gradients) vào các mẫu để demo khả năng phối hợp của tokens trong các component phức tạp.
  - _Acceptance:_ Hero section của Landing Page sử dụng backdrop blur và gradient động liên kết với `--brandPrimary`.

## 2. Data Models & Schema (Lock 2 - MANDATORY FIRST) 💾

```typescript
// Define the structure for Mock Data generation
export interface StudioMockData {
  product: {
    name: string;
    description: string;
    price: string;
    oldPrice: string;
    category: string;
    image: string;
    rating: number;
    reviews: number;
    tags: string[];
  };
  dashboard: {
    totalRevenue: string;
    activeUsers: number;
    conversionRate: string;
    salesCount: number;
    recentTransactions: Array<{
      id: string;
      user: string;
      amount: string;
      status: 'success' | 'pending' | 'failed';
      date: string;
    }>;
  };
}

// Interface for Template Props
export interface TemplateProps {
  data: StudioMockData;
}
```

## 3. API Signatures & Interfaces 🔌

### 3.1 Data Utilities
- **`generateMockData(): StudioMockData`**: Hàm sử dụng `@faker-js/faker` để sinh dữ liệu ngẫu nhiên.
- **`useStudioData()`**: Custom hook để quản lý và cung cấp dữ liệu giả lập cho các templates, hỗ trợ "refresh" dữ liệu.

### 3.2 UI Components
- **`ProductDetail(props: TemplateProps)`**: Template mới cho trang chi tiết sản phẩm.
- **`GlassCard(props: BoxProps)`**: Component wrapper hỗ trợ hiệu ứng Glassmorphism (backdropBlur + semi-transparent border).
- **`VisualSection(props: { variant: 'gradient' | 'glass' })`**: Component trình diễn các hiệu ứng thị giác nâng cao.

## 4. Business Logic & Workflows 🧠

1.  **Data Hydration Workflow:**
    - Khi `StudioView` được mount hoặc template thay đổi → `useStudioData` gọi `generateMockData`.
    - Dữ liệu được truyền xuống các templates qua props.
2.  **Visual Enhancement Logic:**
    - Các giá trị màu sắc trong Gradient và Glassmorphism được tính toán dựa trên biến CSS `--brandPrimary`.
    - Ví dụ: `bg="rgba(var(--brandPrimaryRGB), 0.1)"` kết hợp với `backdropFilter="blur(10px)"`.
3.  **Modularization Strategy:**
    - Các phần lặp lại (Header, Footer, Button groups) sẽ được đưa vào thư mục `src/components/studio/templates/shared/`.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** `generateMockData` phải luôn trả về đối tượng có cấu trúc đúng theo `StudioMockData` interface.
- **TC-2:** Khi nhấn chuyển đổi giữa các template, dữ liệu mới phải được sinh ra (không dùng lại dữ liệu cũ).
- **TC-3:** Các thuộc tính Glassmorphism phải được áp dụng đúng (CSS `backdrop-filter` hiện diện trên DOM).

### Assertion Strategy
- Sử dụng **Vitest** để kiểm tra tính nhất quán của dữ liệu từ Faker.
- Kiểm tra render component bằng **React Testing Library** để xác nhận sự tồn tại của các thẻ ảnh và text từ Mock Data.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Modern, High-Fidelity, Visual-Heavy.
- **Key Elements:**
    - **Backdrop Blur:** Sử dụng `blur(12px)` cho các overlay panels.
    - **Linear Gradients:** Sử dụng gradient từ `var(--brandPrimary)` sang một biến thể nhạt hơn.
    - **Product Cards:** Đổ bóng (shadow) sâu và padding rộng rãi để tạo cảm giác "Premium".

## 6. Integration Points 🔗

- **`@faker-js/faker`**: Thư viện chính để sinh dữ liệu.
- **`Chakra UI v3`**: Framework UI chính cho layout và hiệu ứng.
- **`Style Dictionary (Generated Tokens)`**: Nguồn cấp các biến CSS cho styling.

## 7. Non-Goals & Constraints ⛔

- Không xây dựng trang Checkout hay Giỏ hàng (chỉ dừng ở Product Detail).
- Không tích hợp Backend thật (chỉ dùng Mock Data).
- **Constraint:** Mỗi file template không được vượt quá 300 dòng (cần tách nhỏ sub-components nếu cần).

## 8. Open Questions ❓

- Có nên thêm nút "Refresh Data" trực tiếp trên toolbar của Studio không?
- Hình ảnh sản phẩm nên lấy từ Unsplash (Placeholder) hay sử dụng một tập hợp ảnh cố định?

---
