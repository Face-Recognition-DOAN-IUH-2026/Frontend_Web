import { cloneElement, Fragment, isValidElement, type ReactNode } from "react";

export const LIB_IUH_TABLE_EMPTY = "Chưa cập nhật";
const placeholders = new Set(["", "-", "—", "–", "--", "N/A", "Chưa có giá", "Chưa có thông tin", "Chưa rõ", "Không rõ"]);

/** Format missing display values without touching record data or replacing valid zeroes. */
export function libIuhTableContent(content: ReactNode): ReactNode {
  const visit = (node: ReactNode, root: boolean): ReactNode => {
    if (node == null) return root ? LIB_IUH_TABLE_EMPTY : node;
    if (typeof node === "string") {
      if (!node.trim() && !root) return node;
      return placeholders.has(node.trim()) ? LIB_IUH_TABLE_EMPTY : node;
    }
    if (typeof node === "boolean") return root ? (node ? "Có" : "Không") : node;
    if (Array.isArray(node)) {
      const children = node.map(child => visit(child, false));
      return root && children.every(child => child == null || typeof child === "boolean" || typeof child === "string" && !child.trim()) ? LIB_IUH_TABLE_EMPTY : children;
    }
    if (isValidElement<{ children?: ReactNode }>(node) && node.type === Fragment && node.props.children == null) return root ? LIB_IUH_TABLE_EMPTY : node;
    if (isValidElement<{ children?: ReactNode }>(node) && Object.prototype.hasOwnProperty.call(node.props, "children")) {
      const children = visit(node.props.children, true);
      return children === node.props.children ? node : cloneElement(node, undefined, children);
    }
    return node;
  };
  return visit(content, true);
}
