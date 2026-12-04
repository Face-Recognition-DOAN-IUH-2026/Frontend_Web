"use client";

import { isValidElement, useMemo, useState, type CSSProperties, type Key, type ReactNode } from "react";
import type { TableProps } from "antd/es/table";
import type { ColumnType } from "antd/es/table/interface";
import { styled } from "@mui/material/styles";
import FilterListOutlinedIcon from "@mui/icons-material/FilterListOutlined";
import { LibIuhBox, LibIuhMenuItem, LibIuhSelect, LibIuhSkeleton, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTablePagination, LibIuhTableRow, LibIuhTableSortLabel } from "./primitives";

const tableCellPySx = { py: 5 } as const;

const LibIuhTableViewRoot = styled(LibIuhBox)({ width: "100%", minWidth: 0 });
const LibIuhFilterSelect = styled(LibIuhSelect)({
  minWidth: 24, width: 24, height: 24, marginLeft: 4, verticalAlign: "middle",
  "&:before, &:after": { borderBottom: "none" },
  "& .MuiSelect-select": { padding: "0 !important", minHeight: "0 !important", width: 24, height: 24 },
  "& .MuiSelect-icon": { right: 0, fontSize: 20, pointerEvents: "none" },
});

/** MUI renderer retaining the column/callback contract used by existing screens. */
export default function LibIuhTableView<T extends object>({
  columns = [], dataSource = [], rowKey, loading, pagination,
  scroll, size, bordered, locale, onRow, onChange, className, style,
}: TableProps<T>) {
  const [sort, setSort] = useState<{ key: Key; order: "ascend" | "descend" } | null>(null);
  const [filters, setFilters] = useState<Record<string, Key[]>>({});
  const [localPage, setLocalPage] = useState(1);
  const [localSize, setLocalSize] = useState(10);
  const leafColumns = useMemo(() => {
    const flatten = (items: typeof columns): ColumnType<T>[] => items.flatMap(col =>
      "children" in col ? flatten(col.children) : [col]);
    return flatten(columns);
  }, [columns]);
  const columnKey = (col: ColumnType<T>, index: number) => col.key ?? String(col.dataIndex ?? index);
  const readValue = (record: T, col: ColumnType<T>): unknown => {
    const keys = Array.isArray(col.dataIndex) ? col.dataIndex : [col.dataIndex];
    return keys.reduce<unknown>((value, key) => key == null ? value :
      value != null ? (value as Record<string, unknown>)[String(key)] : undefined, record);
  };
  const filteredRows = useMemo(() => dataSource.filter(record => leafColumns.every((col, index) => {
    const selected = filters[String(columnKey(col, index))];
    return !selected?.length || !col.onFilter || selected.some(value => col.onFilter!(value, record));
  })), [dataSource, leafColumns, filters]);
  const sortedRows = useMemo(() => {
    const col = leafColumns.find((c, i) => columnKey(c, i) === sort?.key);
    const compare = typeof col?.sorter === "function" ? col.sorter :
      typeof col?.sorter === "object" ? col.sorter.compare : undefined;
    return compare && sort ? [...filteredRows].sort((a, b) => compare(a, b, sort.order) * (sort.order === "ascend" ? 1 : -1)) : filteredRows;
  }, [filteredRows, leafColumns, sort]);
  const config = pagination === false ? null : pagination || {};
  const pageSize = config?.pageSize ?? localSize;
  const current = config?.current ?? localPage;
  const total = config?.total ?? sortedRows.length;
  const visibleRows = config && sortedRows.length > pageSize
    ? sortedRows.slice((current - 1) * pageSize, current * pageSize) : sortedRows;
  const isLoading = typeof loading === "boolean" ? loading : !!loading?.spinning;
  const fixedStyle = (col: ColumnType<T>, index: number) => {
    if (!col.fixed) return {};
    const before = col.fixed === "right" ? leafColumns.slice(index + 1) : leafColumns.slice(0, index);
    const offset = before.filter(c => c.fixed === col.fixed).reduce((sum, c) => sum + (Number(c.width) || 160), 0);
    return { position: "sticky", [col.fixed === "right" ? "right" : "left"]: offset, zIndex: 2, bgcolor: "background.paper" } as const;
  };
  const changeSort = (col: ColumnType<T>, index: number) => {
    const key = columnKey(col, index);
    const next = sort?.key !== key ? "ascend" : sort.order === "ascend" ? "descend" : null;
    setSort(next ? { key, order: next } : null);
    onChange?.(config || {}, filters, { column: col, columnKey: key, field: Array.isArray(col.dataIndex) ? col.dataIndex.map(String) : String(col.dataIndex ?? key), order: next ?? undefined }, { currentDataSource: [...sortedRows], action: "sort" });
  };
  const getKey = (record: T, index: number) => typeof rowKey === "function" ? rowKey(record, index) :
    String((record as Record<string, unknown>)[String(rowKey ?? "key")] ?? (record as Record<string, unknown>).id ?? index);
  const renderValue = (col: ColumnType<T>, record: T, index: number): ReactNode => {
    const value = readValue(record, col);
    const result = col.render ? col.render(value, record, index) : value;
    if (result == null) return "Chưa cập nhật";
    if (isValidElement(result) || typeof result !== "object") return result as ReactNode;
    return "children" in result ? result.children as ReactNode : String(result);
  };
  return <LibIuhTableViewRoot className={className} style={style}>
    <LibIuhTableContainer sx={{ maxHeight: scroll?.y, overflow: "auto" }}>
      <LibIuhTable stickyHeader={!!scroll?.y} size={size === "small" ? "small" : "medium"} sx={{
        minWidth: typeof scroll?.x === "boolean" ? "100%" : scroll?.x || "100%",
        ...(bordered ? { "& th, & td": { borderRight: "1px solid", borderColor: "divider" } } : {}),
      }}>
        <LibIuhTableHead><LibIuhTableRow>{leafColumns.map((col, index) => {
          const key = columnKey(col, index);
          const title = typeof col.title === "function" ? col.title({}) : col.title;
          return <LibIuhTableCell key={key} sortDirection={sort?.key === key ? sort.order === "ascend" ? "asc" : "desc" : false} align={col.align === "start" ? "left" : col.align === "end" ? "right" : col.align === "match-parent" ? "inherit" : col.align} sx={{ width: col.width, ...fixedStyle(col, index) }}>
            {col.sorter ? <LibIuhTableSortLabel active={sort?.key === key} direction={sort?.key === key && sort.order === "descend" ? "desc" : "asc"} onClick={() => changeSort(col, index)}>{title}</LibIuhTableSortLabel> : title}
            {!!col.filters?.length && <LibIuhFilterSelect
              multiple variant="standard" displayEmpty renderValue={() => null}
              IconComponent={FilterListOutlinedIcon} value={filters[String(key)] || []}
              inputProps={{ "aria-label": "Lọc " + (typeof title === "string" ? title : String(key)) }}
              onChange={event => {
                const value = event.target.value as Key[];
                const next = { ...filters, [String(key)]: value };
                setFilters(next);
                setLocalPage(1);
                if (current !== 1) config?.onChange?.(1, pageSize);
                onChange?.(config || {}, next, {}, { currentDataSource: [...sortedRows], action: "filter" });
              }}
            >{col.filters.map(option => <LibIuhMenuItem key={String(option.value)} value={option.value as string}>{option.text}</LibIuhMenuItem>)}</LibIuhFilterSelect>}
          </LibIuhTableCell>;
        })}</LibIuhTableRow></LibIuhTableHead>
        <LibIuhTableBody>
          {isLoading ? Array.from({ length: 5 }, (_, i) => <LibIuhTableRow key={i}>{leafColumns.map((_, j) => <LibIuhTableCell key={j}><LibIuhSkeleton /></LibIuhTableCell>)}</LibIuhTableRow>) :
            visibleRows.length ? visibleRows.map((record, index) => {
              const props = onRow?.(record, index);
              return <LibIuhTableRow key={getKey(record, index)} hover {...props} style={props?.style as CSSProperties}>
                {leafColumns.map((col, j) => <LibIuhTableCell data-column-role={String(col.key || "").includes("actions") ? "actions" : undefined} {...col.onCell?.(record, index)} key={columnKey(col, j)} className={typeof readValue(record, col) === "number" ? "LibIuhTable-numericCell" : undefined} align={col.align === "start" ? "left" : col.align === "end" ? "right" : col.align === "match-parent" ? "inherit" : col.align} sx={{ ...fixedStyle(col, j) }}>{renderValue(col, record, index)}</LibIuhTableCell>)}
              </LibIuhTableRow>;
            }) : <LibIuhTableRow><LibIuhTableCell colSpan={Math.max(leafColumns.length, 1)} align="center" sx={tableCellPySx}>{locale?.emptyText as ReactNode || "Không có dữ liệu"}</LibIuhTableCell></LibIuhTableRow>}
        </LibIuhTableBody>
      </LibIuhTable>
    </LibIuhTableContainer>
    {config && <LibIuhTablePagination component="div" count={total} page={Math.min(Math.max(current - 1, 0), Math.max(Math.ceil(total / pageSize) - 1, 0))}
      rowsPerPage={pageSize} rowsPerPageOptions={config.showSizeChanger === false ? [] : (config.pageSizeOptions || [10, 20, 50, 100]).map(Number)}
      labelRowsPerPage="Số dòng mỗi trang:"
      labelDisplayedRows={({ from, to, count }) => config.showTotal ? config.showTotal(count, [from, to]) : from + "–" + to + " / " + count}
      onPageChange={(_, page) => { setLocalPage(page + 1); config.onChange?.(page + 1, pageSize); }}
      onRowsPerPageChange={event => { const next = Number(event.target.value); setLocalSize(next); setLocalPage(1); config.onChange?.(1, next); }}
    />}
  </LibIuhTableViewRoot>;
}
