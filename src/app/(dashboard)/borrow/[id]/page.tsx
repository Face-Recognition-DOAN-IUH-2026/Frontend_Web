"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import CheckIcon from "@mui/icons-material/Check";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission } from "@/lib/permission-context";
import type { PatronPublic } from "@/interface/Ipatrons";
import LibIuhDetailImage from "@/shared/LibIuhDetailImage";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhQuickInfo from "@/shared/LibIuhQuickInfo";
import { LibIuhAlert, LibIuhBox, LibIuhButton, LibIuhIconButton, LibIuhLinearProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import { SlipBooksInfo, SlipIcon, SlipPatronInfo } from "../SlipInfoCards";
import { formatSlipDate, groupBorrowSlips, slipStatuses, type SlipSummary } from "../slip-data";

export default function BorrowSlipDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { canAccessPage } = usePermission();
  const [detail, setDetail] = useState<{ slip: SlipSummary; patron: PatronPublic | null }>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [request, setRequest] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setDetail(undefined);
    setError("");
    setCopyStatus("");

    async function load() {
      try {
        const records = await api.getBorrowHistory();
        const slip = groupBorrowSlips(records.filter(record => record.slip_id === id))[0];
        if (!active || !slip) return;
        const patron = await api.getPatron(slip.patronId).catch(() => null);
        if (active) setDetail({ slip, patron });
      } catch (err) {
        if (active) setError(getErrorMessage(err) || "Không thể tải chi tiết phiếu mượn.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => { active = false; };
  }, [id, request]);

  const slip = detail?.slip;
  const patron = detail?.patron;
  const studentCode = patron?.student_code || patron?.studentCode;
  const dateRange = slip ? formatSlipDate(slip.borrowedAt) + " – " + formatSlipDate(slip.dueAt) : "";
  const notes = slip ? [...new Set(slip.records.map(item => item.note).filter(Boolean))].join(" · ") : "";
  const staff = slip ? [...new Set(slip.records.map(item => item.returned_by_email).filter(Boolean))].join(", ") : "";
  const canReturn = !!studentCode && slip?.status !== "returned" && canAccessPage("/return");

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus("Đã sao chép.");
    } catch {
      setCopyStatus("Không thể sao chép.");
    }
  }

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader title="Chi tiết phiếu mượn" breadcrumbLabels={{ "/borrow": "Danh sách phiếu mượn" }}
        actions={canReturn && (
          <LibIuhButton variant="contained" color="warning" data-appearance="solid" startIcon={<CheckIcon />}
            onClick={() => router.push("/return?studentCode=" + encodeURIComponent(studentCode ?? ""))}>
            Xác nhận trả sách
          </LibIuhButton>
        )} />
      <LibIuhPageBody>
        {loading ? <LibIuhLinearProgress aria-label="Đang tải phiếu mượn" /> : error ? (
          <LibIuhAlert severity="error" action={<LibIuhButton onClick={() => setRequest(value => value + 1)}>Thử lại</LibIuhButton>}>{error}</LibIuhAlert>
        ) : !slip ? (
          <LibIuhAlert severity="info">Không tìm thấy phiếu mượn.</LibIuhAlert>
        ) : (
          <>
            <LibIuhStack spacing={0.5}>
              <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <LibIuhTypography component="h2" sx={{ fontSize: 20, fontWeight: 600 }}>Thông tin chung</LibIuhTypography>
                <SlipIcon name="history" />
              </LibIuhStack>
              <LibIuhStack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
                {[{ label: "Mã phiếu", value: slip.id }, { label: "Mã sinh viên", value: studentCode }].map(item => item.value && (
                  <LibIuhStack key={item.label} direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    <LibIuhTypography variant="body2" color="text.secondary">{item.value}</LibIuhTypography>
                    <LibIuhIconButton size="small" aria-label={"Sao chép " + item.label.toLowerCase()} onClick={() => void copy(item.value!)}>
                      <SlipIcon name="copy" />
                    </LibIuhIconButton>
                  </LibIuhStack>
                ))}
                <LibIuhTypography role="status" variant="caption">{copyStatus}</LibIuhTypography>
              </LibIuhStack>
            </LibIuhStack>
            <LibIuhBox sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(180px, 24%) minmax(0, 1fr)" }, gap: 3 }}>
              <LibIuhBox sx={{ maxWidth: { xs: 300, md: "none" } }}>
                <LibIuhDetailImage src={patron?.avatar_url || patron?.avatarUrl} alt={patron?.full_name || "Ảnh người mượn"} />
              </LibIuhBox>
              <LibIuhStack spacing={2} sx={{ minWidth: 0 }}>
                <LibIuhBox sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", xl: "repeat(4, minmax(0, 1fr))" }, gap: 2 }}>
                  <LibIuhQuickInfo label="Tên sinh viên" value={patron?.full_name || patron?.fullName} icon={<SlipIcon name="quickPerson" />} />
                  <LibIuhQuickInfo label="Số sách mượn" value={slip.records.length} icon={<SlipIcon name="quickAdd" />} />
                  <LibIuhQuickInfo label="Trạng thái" value={slipStatuses[slip.status].label} icon={<SlipIcon name="quickAdd" />} />
                  <LibIuhQuickInfo label="Ghi chú" value={notes} />
                  <LibIuhQuickInfo label="Tên lớp" value={patron?.class_name || patron?.className} icon={<SlipIcon name="quickAdd" />} />
                  <LibIuhQuickInfo label="Thời gian mượn" value={dateRange} icon={<SlipIcon name="quickAdd" />} />
                  <LibIuhQuickInfo label="Người xác nhận trả" value={staff} icon={<SlipIcon name="quickAdd" />} />
                </LibIuhBox>
                <LibIuhStack spacing={1}>
                  <LibIuhTypography component="h2" sx={{ fontWeight: 600 }}>Thông tin sách mượn</LibIuhTypography>
                  <SlipBooksInfo records={slip.records} slipCode={slip.id} />
                </LibIuhStack>
                {patron && <SlipPatronInfo patron={patron} />}
              </LibIuhStack>
            </LibIuhBox>
          </>
        )}
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
