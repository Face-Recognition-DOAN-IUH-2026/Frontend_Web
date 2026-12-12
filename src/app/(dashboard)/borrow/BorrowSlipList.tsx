"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AddIcon from "@mui/icons-material/Add";
import api, { getErrorMessage } from "@/lib/api-client";
import type { PatronPublic } from "@/interface/Ipatrons";
import LibIuhDataTable, { type DataTableColumn } from "@/shared/LibIuhDataTable";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import { LibIuhAlert, LibIuhAvatar, LibIuhButton, LibIuhChip, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { formatSlipDate, groupBorrowSlips, loadSlipPatrons, normalizeSlipSearch, slipStatuses, type SlipSummary } from "./slip-data";

type Filter = "all" | SlipSummary["status"];
type SlipRow = SlipSummary & { full_name: string; studentCode: string; avatar?: string | null };

const columns: DataTableColumn<SlipRow>[] = [
  {
    key: "full_name", label: "Người mượn", width: 300,
    render: (_, row) => (
      <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <LibIuhAvatar src={row.avatar || undefined} sx={{ width: 32, height: 32, fontSize: 12, bgcolor: "primary.main" }}>
          {row.full_name.split(/\s+/).slice(-2).map(word => word.charAt(0)).join("").toUpperCase()}
        </LibIuhAvatar>
        <LibIuhStack sx={{ minWidth: 0 }}>
          <LibIuhTypography noWrap sx={{ fontWeight: 600, color: "primary.main" }} title={row.full_name}>{row.full_name}</LibIuhTypography>
          <LibIuhTypography noWrap variant="caption" color="text.secondary" title={row.id}>{row.id}</LibIuhTypography>
        </LibIuhStack>
      </LibIuhStack>
    ),
  },
  { key: "records", label: "Số sách mượn", align: "right", width: 145, render: (_, row) => row.records.length },
  { key: "borrowedAt", label: "Ngày mượn", width: 155, sortable: true, render: (_, row) => formatSlipDate(row.borrowedAt) },
  {
    key: "status", label: "Trạng thái", width: 145,
    render: (_, row) => <LibIuhChip size="small" label={slipStatuses[row.status].label} color={slipStatuses[row.status].tone} />,
  },
];

export default function BorrowSlipList() {
  const router = useRouter();
  const [slips, setSlips] = useState<SlipSummary[]>([]);
  const [patrons, setPatrons] = useState(new Map<string, PatronPublic>());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [patronError, setPatronError] = useState(false);
  const [request, setRequest] = useState(0);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setPatronError(false);

    async function load() {
      try {
        const data = groupBorrowSlips(await api.getBorrowHistory());
        if (!active) return;
        setSlips(data);
        try {
          const names = await loadSlipPatrons(data);
          if (active) setPatrons(names);
        } catch {
          if (active) setPatronError(true);
        }
      } catch (err) {
        if (active) setError(getErrorMessage(err) || "Không thể tải danh sách phiếu mượn.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => { active = false; };
  }, [request]);

  const matching = useMemo(() => {
    const query = normalizeSlipSearch(search);
    return slips.map((slip): SlipRow => {
      const patron = patrons.get(slip.patronId);
      return {
        ...slip,
        full_name: patron?.full_name || patron?.fullName || slip.patronId,
        studentCode: patron?.student_code || patron?.studentCode || "",
        avatar: patron?.avatar_url || patron?.avatarUrl,
      };
    }).filter(row => [row.full_name, row.studentCode, row.id]
      .some(value => normalizeSlipSearch(value).includes(query)));
  }, [patrons, search, slips]);

  const rows = filter === "all" ? matching : matching.filter(row => row.status === filter);
  const openDetail = (row: SlipRow) => router.push("/borrow/" + encodeURIComponent(row.id));
  const changeSearch = (value: string) => { setSearch(value); setPage(0); };

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader title="Danh sách phiếu mượn"
        actions={<LibIuhButton variant="contained" startIcon={<AddIcon />} onClick={() => router.push("/borrow/new")}>Thêm phiếu mượn</LibIuhButton>} />
      <LibIuhPageBody>
        <LibIuhFilterTabs<Filter> value={filter} onChange={value => { setFilter(value); setPage(0); }}
          label="Trạng thái phiếu mượn"
          options={[
            { value: "all", label: "Tất cả", count: matching.length },
            ...(["borrowed", "returned", "overdue"] as const).map(value => ({
              value, ...slipStatuses[value], count: matching.filter(row => row.status === value).length,
            })),
          ]} />
        <LibIuhSearchField value={search} onChange={changeSearch} onClear={() => changeSearch("")}
          placeholder="Tìm theo tên người mượn, mã sinh viên hoặc mã phiếu" />
        {patronError && <LibIuhAlert severity="warning">Chưa tải được thông tin người mượn. Mã bạn đọc vẫn được hiển thị.</LibIuhAlert>}
        {error ? (
          <LibIuhAlert severity="error" action={<LibIuhButton onClick={() => setRequest(value => value + 1)}>Thử lại</LibIuhButton>}>{error}</LibIuhAlert>
        ) : (
          <LibIuhDataTable columns={columns} rows={rows} loading={loading}
            getRowId={row => row.id} onRowClick={openDetail}
            rowActions={row => [{ key: "view", label: "Xem chi tiết", onClick: () => openDetail(row) }]}
            page={Math.min(page, Math.max(0, Math.ceil(rows.length / pageSize) - 1))}
            rowsPerPage={pageSize} totalCount={rows.length} onPageChange={setPage}
            onRowsPerPageChange={value => { setPageSize(value); setPage(0); }}
            scrollX={760} emptyTitle="Không tìm thấy phiếu mượn" />
        )}
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
