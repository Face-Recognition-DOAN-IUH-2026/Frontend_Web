"use client";

import LibIuhMoreActions, { type LibIuhRowAction } from "./LibIuhMoreActions";
import { ReactNode } from "react";
import LibIuhTableView from "@/shared/LibIuhTableView";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";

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

interface DataTableProps<T = any> {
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

export default function LibIuhDataTable<T extends Record<string, any>>({
  columns,
  rowActions,
  rows,
  loading = false,
  emptyTitle = "Không có dữ liệu",
  emptyDescription,
  page = 0,
  rowsPerPage = 10,
  totalCount,
  onPageChange,
  onRowsPerPageChange,
  onRowClick,
  getRowId,
  scrollX,
}: DataTableProps<T>) {
  const visibleColumns = rowActions ? columns.filter(col => col.key !== "actions" && col.label !== "Thao tác") : columns;
  const antdColumns: ColumnsType<T> = visibleColumns.map((col) => {
    const colDef: ColumnsType<T>[number] = {
      key: col.key,
      dataIndex: col.key,
      title: col.label,
      align: col.align || "left",
      width: col.width,
      fixed: col.fixed,
      sorter: col.sortable ? (a: T, b: T) => {
        const av = a[col.key];
        const bv = b[col.key];
        if (av == null && bv == null) return 0;
        if (av == null) return -1;
        if (bv == null) return 1;
        if (typeof av === "number" && typeof bv === "number") return av - bv;
        return String(av).localeCompare(String(bv));
      } : undefined,
      render: col.render
        ? (value: any, row: T, index: number) => col.render!(value, row, index)
        : (value: any) => value ?? "Chưa cập nhật",
    };

    if (col.filterOptions) {
      colDef.filters = col.filterOptions.map((o) => ({ text: o.text, value: o.value }));
      colDef.onFilter = (value: any, record: T) => String(record[col.key]) === String(value);
    }

    return colDef;
  });

  if (rowActions) antdColumns.push({
    key: "__actions", title: "", align: "right", width: 64, fixed: "right",
    render: (_: unknown, record: T) => <LibIuhMoreActions actions={rowActions(record)} label={"Thao tác " + String(record.full_name || record.title || record.id || "")} />,
  });

  const pagination: TablePaginationConfig | false = totalCount !== undefined && onPageChange
    ? {
        current: page + 1,
        pageSize: rowsPerPage,
        total: totalCount,
        showSizeChanger: !!onRowsPerPageChange,
        pageSizeOptions: ["10", "20", "50", "100"],
        showTotal: (total, range) => `${range[0]}-${range[1]} / ${total}`,
        onChange: (p: number, ps: number) => {
          // antd bắn onChange cho cả 2 hành động:
          // - chuyển trang (pageSize giữ nguyên) -> chỉ báo đổi trang
          // - đổi pageSize (kèm reset trang) -> chỉ báo đổi size, parent tự về trang đầu
          if (ps && ps !== rowsPerPage) {
            onRowsPerPageChange?.(ps);
          } else {
            onPageChange(p - 1);
          }
        },
      }
    : false;

  if (!loading && rows.length === 0) {
    return <LibIuhEmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <LibIuhTableView<T>
      columns={antdColumns}
      dataSource={rows}
      rowKey={getRowId ? (row: T) => getRowId(row) : undefined}
      loading={loading}
      size="small"
      pagination={pagination}
      scroll={scrollX ? { x: scrollX } : undefined}
      onRow={onRowClick ? (record: T) => ({ onClick: () => onRowClick(record), style: { cursor: "pointer" } }) : undefined}
    />
  );
}
