"use client";
import type { UserPublic } from "@/interface/Iauth";
import type { BorrowRecord } from "@/interface/Iborrow";
import type { AccessLogPublic } from "@/interface/Iaccess";
import LibIuhQuickInfo from "./LibIuhQuickInfo";

import { useEffect, useMemo, useState } from "react";
import { styled } from "@mui/material/styles";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import { formatDate, formatDateTime, roleLabel, statusLabel } from "@/lib/utils";
import LibIuhFilterTabs from "./LibIuhFilterTabs";
import LibIuhDataTable from "./LibIuhDataTable";
import LibIuhSearchField from "./LibIuhSearchField";
import LibIuhDetailImage from "./LibIuhDetailImage";
import LibIuhDetailSectionHeader from "./LibIuhDetailSectionHeader";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogContent, LibIuhDialogTitle, LibIuhGrid, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhSemiboldText } from "./primitives";

const iconFontSizeSx = { fontSize: 20 } as const;
const boxTabpanelPSx = { p: { xs: 2, md: 3 } } as const;
const boxBorderBorderColorSx = { border: 1, borderColor: "divider", borderRadius: "4px", mt: 2, p: 2 } as const;
const typographyAppearanceSx = { "&&&": { fontSize: 16, fontWeight: 400 } } as const;
const typographyFontSizeOverflowWrapSx = { fontSize: 14, overflowWrap: "anywhere", mt: 1 } as const;
const chipMtSx = { mt: 1.5 } as const;
const chipMtMlSx = { mt: 1.5, ml: 1 } as const;
const boxPTextAlignSx = { p: 4, textAlign: "center" } as const;
const boxBorderBottomBorderColorSx = { borderBottom: 1, borderColor: "divider", pb: 2 } as const;
const buttonMtSx = { mt: 2 } as const;

const LibIuhDetailPanel = styled(LibIuhPaper)(({ theme }) => ({ border: "1px solid " + theme.palette.divider, borderRadius: 4, boxShadow: "none", overflow: "hidden" }));

export default function LibIuhPersonDetail({ user, linkedPatronId }: { user: UserPublic; linkedPatronId?: string }) {
  const { can, canAccessPage } = usePermission();
  const [tab, setTab] = useState("general");
  const [patronId, setPatronId] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);
  const [borrows, setBorrows] = useState<BorrowRecord[]>([]);
  const [logs, setLogs] = useState<AccessLogPublic[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [selected, setSelected] = useState<BorrowRecord[] | null>(null);
  const canBorrow = can("borrows", "read");
  const canLogs = canAccessPage("/history");

  useEffect(() => {
    setTab("general"); setPage(0); setPatronId(null); setResolved(false); setBorrows([]); setLogs([]); setError("");
  }, [user.id]);

  useEffect(() => {
    if (tab === "general" || (tab === "access" ? !canLogs : !canBorrow)) return;
    let alive = true;
    setBusy(true); setError("");
    (async () => {
      let linked = patronId;
      if (!resolved) {
        const relation = user as UserPublic & { patron_id?: string; patronId?: string };
        linked = linkedPatronId || relation.patron_id || relation.patronId || null;
        if (!linked && (user.student_code || user.card_number)) {
          const result = await api.lookupPatron(user.student_code || undefined, user.card_number || undefined);
          const patron = result.patron;
          if (patron && ((user.student_code && patron.student_code === user.student_code) || (user.card_number && patron.card_number === user.card_number))) linked = patron.id;
        }
        if (!linked && user.email) {
          const result = await api.searchPatrons(user.email, undefined, 0, 1000);
          const matches = result.items.filter(p => p.email?.toLowerCase() === user.email.toLowerCase());
          if (matches.length === 1) linked = matches[0].id;
        }
        if (alive) { setPatronId(linked); setResolved(true); }
      }
      if (!linked) return;
      if (tab === "access") {
        const result = await api.getAccessLogs({ patronId: linked, skip: page * 20, limit: 20 });
        if (alive) { setLogs(result.items); setTotal(result.total); }
      } else {
        const result = await api.getBorrowHistory({ patronId: linked });
        if (alive) setBorrows(result);
      }
    })().catch(err => { if (alive) setError(getErrorMessage(err) || "Không thể tải lịch sử. Vui lòng thử lại."); })
      .finally(() => { if (alive) setBusy(false); });
    return () => { alive = false; };
  // Resolution belongs to this request; state updates must not cancel it.
  }, [linkedPatronId, user.id, user.student_code, user.card_number, user.email, tab, page, retry, canBorrow, canLogs]);

  const stateOf = (record: BorrowRecord) => record.return_at || record.status === "returned" ? "returned" : new Date(record.due_at).getTime() < Date.now() ? "overdue" : "active";
  const records = useMemo(() => borrows.filter(record => (filter === "all" || stateOf(record) === filter) &&
    [record.book?.title, record.book?.isbn, record.copy?.barcode, record.slip_id, record.id].some(value => String(value || "").toLowerCase().includes(query.toLowerCase()))), [borrows, filter, query]);
  const slips = useMemo(() => {
    const groups = new Map<string, BorrowRecord[]>();
    for (const record of records) { const key = record.slip_id || record.id; groups.set(key, [...(groups.get(key) || []), record]); }
    return [...groups].map(([id, items]) => ({ id, items, books: items.map(item => item.book?.title || item.book_id).join(", "), count: items.length, borrow_at: items[0].borrow_at }));
  }, [records]);
  const status = (record: BorrowRecord) => { const value = stateOf(record); return <LibIuhChip size="small" label={value === "returned" ? "Đã trả" : value === "overdue" ? "Quá hạn" : "Đang mượn"} color={value === "returned" ? "success" : value === "overdue" ? "error" : "primary"} />; };
  const fieldIcon = (label: string) => {
    const Icon = label === "Email" ? MailOutlinedIcon : label.includes("điện thoại") ? PhoneOutlinedIcon : label.includes("Lớp") || label.includes("Khóa học") ? SchoolOutlinedIcon : label.includes("Địa chỉ") ? LocationOnOutlinedIcon : label.includes("Ngày") || label.includes("Hạn") ? CalendarTodayOutlinedIcon : label.includes("Vai trò") || label.includes("Trạng thái") ? ShieldOutlinedIcon : label.includes("gần nhất") || label.includes("Cổng") ? HistoryOutlinedIcon : label.includes("Mã") || label.includes("thẻ") || label.includes("CCCD") ? BadgeOutlinedIcon : PersonOutlinedIcon;
    return <Icon sx={iconFontSizeSx} />;
  };
  const fields: [string, string | null | undefined][] = [
    ["Họ và tên", user.full_name], ["Email", user.email], ["Số điện thoại", user.phone],
    ["Lớp", user.class_name], ["Khóa học", user.course], ["CCCD / CMND", user.identity_number], ["Địa chỉ thường trú", user.permanent_address || user.permanentAddress],
    ["Số thẻ thư viện", user.card_number], ["Ngày cấp thẻ", formatDate(user.issue_date)], ["Hạn thẻ", formatDate(user.membership_expiry)],
    ["Vai trò", roleLabel(user.role)], ["Trạng thái", statusLabel(user.status || "active")], ["Ngày tạo", formatDateTime(user.created_at)],
    ["Lần vào gần nhất", formatDateTime(user.last_entry_at)], ["Cổng ghi nhận", user.last_entry_camera], ["Trạng thái hiện tại", user.current_status],
  ];
  return <LibIuhDetailPanel>
    <LibIuhFilterTabs value={tab} uppercase={false} label="Thông tin người dùng" onChange={value => { setTab(value); setPage(0); setQuery(""); setFilter("all"); }} options={[
      { value: "general", label: "Thông tin chung" }, { value: "slips", label: "Phiếu mượn" },
      { value: "history", label: "Lịch sử mượn" }, { value: "access", label: "Lịch sử ra vào" },
    ]} />
    <LibIuhBox role="tabpanel" sx={boxTabpanelPSx}>
      {tab === "general" ? <>
        <LibIuhGrid container spacing={4}>
          <LibIuhGrid size={{ xs: 12, md: 3 }}>
            <LibIuhDetailSectionHeader heading="Thông tin chung" title={user.full_name || user.email} subtitle={user.student_code || "Chưa có mã sinh viên/nhân viên"} />
            <LibIuhDetailImage src={user.avatar_url || (user as UserPublic & { avatarUrl?: string }).avatarUrl} alt={user.full_name || "Ảnh người dùng"} />
            <LibIuhBox sx={boxBorderBorderColorSx}>
              <LibIuhTypography sx={typographyAppearanceSx}>{user.full_name || user.email}</LibIuhTypography>
              <LibIuhTypography color="text.secondary" sx={typographyFontSizeOverflowWrapSx}>{user.email}</LibIuhTypography>
              <LibIuhChip size="small" label={roleLabel(user.role)} sx={chipMtSx} />
              {user.has_face && <LibIuhChip size="small" color="success" label="Face ID" sx={chipMtMlSx} />}
            </LibIuhBox>
          </LibIuhGrid>
          <LibIuhGrid size={{ xs: 12, md: 9 }}>
            <LibIuhGrid container spacing={3}>
              {fields.map(([label, value]) => <LibIuhGrid key={label} size={{ xs: 12, sm: 6 }}><LibIuhQuickInfo icon={fieldIcon(label)} label={label} value={value || "Chưa cập nhật"} /></LibIuhGrid>)}
            </LibIuhGrid>
          </LibIuhGrid>
        </LibIuhGrid>
      </> : (tab === "access" ? !canLogs : !canBorrow) ? <LibIuhAlert severity="info">Bạn không có quyền xem dữ liệu này.</LibIuhAlert>
        : error ? <LibIuhAlert severity="error" action={<LibIuhButton onClick={() => setRetry(value => value + 1)}>Thử lại</LibIuhButton>}>{error}</LibIuhAlert>
        : busy ? <LibIuhBox sx={boxPTextAlignSx}><LibIuhCircularProgress aria-label="Đang tải lịch sử" /></LibIuhBox>
        : resolved && !patronId ? <LibIuhAlert severity="info">Tài khoản chưa liên kết với hồ sơ độc giả. Chưa có dữ liệu mượn sách và ra vào để hiển thị.</LibIuhAlert>
        : tab === "access" ? <LibIuhDataTable columns={[
          { key: "access_time", label: "Thời gian", render: value => formatDateTime(value) },
          { key: "access_type", label: "Lượt", render: value => value === "entry" ? "Vào" : value === "exit" ? "Ra" : value },
          { key: "camera_id", label: "Cổng / Camera" }, { key: "verify_method", label: "Xác thực" }, { key: "status", label: "Trạng thái" },
        ]} rows={logs} getRowId={row => row.id} page={page} rowsPerPage={20} totalCount={total} onPageChange={setPage} emptyTitle="Chưa có lịch sử ra vào" /> : <LibIuhStack spacing={2}>
          <LibIuhFilterTabs value={filter} onChange={value => { setFilter(value); setPage(0); }} options={[
            { value: "all", label: "Tất cả", count: borrows.length }, { value: "active", label: "Đang mượn", count: borrows.filter(r => stateOf(r) === "active").length },
            { value: "returned", label: "Đã trả", tone: "success", count: borrows.filter(r => stateOf(r) === "returned").length }, { value: "overdue", label: "Quá hạn", tone: "error", count: borrows.filter(r => stateOf(r) === "overdue").length },
          ]} />
          <LibIuhSearchField value={query} onChange={value => { setQuery(value); setPage(0); }} placeholder="Tìm tên sách, ISBN, mã phiếu..." />
          {tab === "slips" ? <LibIuhDataTable columns={[
            { key: "id", label: "Mã phiếu mượn" }, { key: "books", label: "Sách" }, { key: "count", label: "Số bản" }, { key: "borrow_at", label: "Ngày mượn", render: value => formatDateTime(value) },
          ]} rows={slips} page={page} rowsPerPage={10} totalCount={slips.length} onPageChange={setPage} getRowId={row => row.id}
            rowActions={row => [{ key: "view", label: "Xem chi tiết", onClick: () => setSelected(row.items) }]} emptyTitle="Chưa có phiếu mượn phù hợp" />
          : <LibIuhDataTable columns={[
            { key: "book_id", label: "Sách", render: (_, row: BorrowRecord) => row.book?.title || row.book_id },
            { key: "borrow_at", label: "Ngày mượn", render: value => formatDateTime(value) }, { key: "due_at", label: "Hạn trả", render: value => formatDate(value) },
            { key: "return_at", label: "Ngày trả", render: value => formatDateTime(value) }, { key: "status", label: "Trạng thái", render: (_, row: BorrowRecord) => status(row) },
          ]} rows={records} page={page} rowsPerPage={10} totalCount={records.length} onPageChange={setPage} getRowId={row => row.id}
            rowActions={row => [{ key: "view", label: "Xem chi tiết", onClick: () => setSelected([row]) }]} emptyTitle="Chưa có lịch sử mượn phù hợp" />}
        </LibIuhStack>}
    </LibIuhBox>
    <LibIuhDialog open={!!selected} onClose={() => setSelected(null)} fullWidth maxWidth="md"><LibIuhDialogTitle>Chi tiết phiếu mượn</LibIuhDialogTitle><LibIuhDialogContent>
      <LibIuhStack spacing={2}>{selected?.map(record => <LibIuhBox key={record.id} sx={boxBorderBottomBorderColorSx}>
        <LibIuhSemiboldText>{record.book?.title || record.book_id}</LibIuhSemiboldText>
        <LibIuhTypography>Mã phiếu: {record.slip_id || record.id} · Mã bản sao: {record.copy?.barcode || record.copy_id || "—"}</LibIuhTypography>
        <LibIuhTypography>Ngày mượn: {formatDateTime(record.borrow_at)} · Hạn trả: {formatDate(record.due_at)} · Ngày trả: {formatDateTime(record.return_at)}</LibIuhTypography>
        {status(record)}{record.note && <LibIuhTypography>Ghi chú: {record.note}</LibIuhTypography>}
      </LibIuhBox>)}</LibIuhStack><LibIuhButton sx={buttonMtSx} onClick={() => setSelected(null)}>Đóng</LibIuhButton>
    </LibIuhDialogContent></LibIuhDialog>
  </LibIuhDetailPanel>;
}
