import type { ReactNode } from "react";
import type { LibIuhRowAction } from "@/interface/IMoreActions";

export interface PagedCollection<T> { items: T[]; total: number }

export interface DataTableColumn<T = any> {
  key: string;
  label: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  width?: number | string;
  fixed?: "left" | "right";
  filterOptions?: { text: string; value: string }[];
  render?: (value: any, row: T, index: number) => ReactNode;
}

export interface DataTableProps<T = any> {
  columns: DataTableColumn<T>[];
  rowActions?: (row: T) => LibIuhRowAction[];
  rows: T[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  page?: number;
  rowsPerPage?: number;
  totalCount?: number;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  onRowClick?: (row: T) => void;
  getRowId?: (row: T) => string | number;
  scrollX?: number | string;
}

export interface TableSkeletonProps {
  columns?: number;
  rows?: number;
  height?: number;
}
