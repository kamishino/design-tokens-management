# 🏭 SPECIFICATION: High-Fidelity Master Inspector

**ID:** 051
**Type:** SPEC
**Slug:** hi-fi-master-inspector
**Parent:** 051-S1-IDEA-hi-fi-master-inspector.md
**Status:** DRAFT

---

## 📌 Context Anchoring (Lock 1)

- **Project Goal:** Build a SSOT for Design Tokens with high-fidelity inspection tools.
- **Core Painkiller:** Tách biệt hoàn toàn tầng ứng dụng và nền tảng, đồng thời triệt tiêu hiện tượng "Layout Jitter" khi dùng tooltip.

## 1. User Stories 👤

- **Story:** As a Designer, I want to see Semantic tokens in their own dedicated area so I can focus on brand-level overrides without seeing hundreds of primitives.
  - _Acceptance:_ Two distinct visual containers for Semantic and Foundation groups.
- **Story:** As a User, I want the tooltip to float over the content without changing the height of the row I am hovering over.
  - _Acceptance:_ Tooltip content is rendered via a Portal and uses absolute positioning.

## 2. Data Models & Schema (Lock 2) 💾

```typescript
/**
 * 1. Layout Structure
 * VStack (Main Content Area)
 *  ├── SemanticGroup (Container)
 *  │    └── CategoryAccordion (semanticCats)
 *  ├── Divider (Visual Split)
 *  └── FoundationGroup (Container)
 *       └── CategoryAccordion (foundationCats)
 */

/**
 * 2. Tooltip Component Signature
 * RootValueTooltip(props: { token: TokenDoc, children: ReactNode })
 *  └── Tooltip.Trigger (wraps child)
 *  └── Portal (escapes DOM flow)
 *       └── Tooltip.Content (Absolute position)
 */
```

## 3. API Signatures & Interfaces 🔌

- **Component:** `MasterSection(props: { title: string, icon: ReactNode, categories: FileCategory[], color: string })`
- **Component:** `AbsoluteTooltip(props: { content: ReactNode, trigger: ReactNode })`

## 4. Business Logic & Workflows 🧠

1.  **Strict Partitioning:**
    - `semanticCats` and `foundationCats` are rendered in completely separate `MasterSection` instances.
    - No shared `AccordionRoot` across groups to ensure physical separation.
2.  **Portal-based Hover:**
    - Tooltip content is injected at the end of `<body>` (via Portal).
    - It uses the `trigger` position to calculate its own `absolute` coordinates.
3.  **Layout Locking:**
    - `TokenTable` uses `table-layout: fixed`.
    - Rows have a `min-height` or fixed height CSS property.

## 4.5 Test Specification (TDD Mandate) 🧪

### Test Cases
- **TC-1:** Kiểm tra DOM: Thẻ Tooltip Content không được nằm bên trong `<td>` sau khi hiển thị (phải nằm trong Portal container).
- **TC-2:** Kiểm tra Visual: Kích thước của `Table.Row` phải giữ nguyên (0px delta) trước và sau khi hover vào reference.

## 5. UI/UX Specifications 🎨

- **Aesthetic Goal:** Professional Studio tools (e.g. Figma/Framer inspector).
- **Key Elements:**
    - **Separation:** Khoảng cách giữa 2 nhóm là `32px` với một tiêu đề `Heading size="sm"`.
    - **Floating Tooltip:** Shadow `2xl`, border mỏng, nền `gray.900` với opacity `0.95` và backdrop blur.

## 6. Integration Points 🔗

- **`TokenViewer.tsx`**: Phân chia layout thành 2 `MasterSection`.
- **`TokenTable.tsx`**: Nâng cấp `RootValueTooltip` lên bản Pro (Portal).

## 7. Non-Goals & Constraints ⛔

- Không thay đổi logic filter của Task 047.
- **Constraint:** Phải đảm bảo hiệu năng khi render hàng chục tooltip portal.
