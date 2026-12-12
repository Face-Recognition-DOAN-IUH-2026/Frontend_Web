"use client";
import type { BorrowRecord, StaffActiveBorrowerSummary, StaffPatronActiveBorrowsResponse } from "@/interface/Iborrow";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import LibIuhPageBody from "@/shared/LibIuhPageBody";



import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAlertTitle, LibIuhBadge, LibIuhButton, LibIuhGrid, LibIuhStack, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LibIuhSlide as Slide } from "@/shared/primitives";
import ReturnIcon from "@mui/icons-material/AssignmentReturnOutlined";
import WarningAmberIcon from "@mui/icons-material/WarningAmberOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { slideInRight } from "@/lib/animations";
import { getAlertSeverity, getAlertTitle } from "@/lib/alert-utils";
import { usePermission } from "@/lib/permission-context";
import { useToast } from "@/lib/toast-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhOverdueGuideModal from "@/shared/LibIuhOverdueGuideModal";
import OperatorPresenceGate from "@/app/(dashboard)/_components/OperatorPresenceGate";
import type { PaymentOrderResponse, PendingPaymentOrder, ReconcilePaymentOrder } from "@/interface/Iborrow";

import {
  ReturnMetricsBar,
  ReturnBorrowerList,
  type BorrowerFilter,
  ReturnActiveBorrows,
  ReturnScannerDialog,
  ReturnConfirmDialog,
  ReturnReceipt,
  DynamicQrPaymentDialog,
  FinesLedger,
  PendingPaymentOrders,
  ReconcilePaymentOrders,
} from "@/app/(dashboard)/_components/return";

const buttonContainedColorFontWeightSx = {
  color: "error.main",
  fontWeight: 700,
  textTransform: "none",
  bgcolor: "white",
  "&:hover": { bgcolor: LIB_IUH_COLORS.grey },
} as const;

const buttonOutlinedColorBorderColorSx = {
  color: "text.primary",
  borderColor: "divider",
  "&:hover": { borderColor: "primary.main", bgcolor: "action.hover" },
} as const;
const alertFilledBorderRadiusAlignItemsSx = {
  borderRadius: 2,
  alignItems: "center",
  boxShadow: "0 4px 12px rgba(211,47,47,0.25)",
  "& .MuiAlert-message": { flex: 1 },
} as const;
const buttonOutlinedColorFontWeightSx = {
  color: "white",
  fontWeight: 700,
  textTransform: "none",
  borderColor: "rgba(255,255,255,0.7)",
  "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" },
} as const;
const typographyCaptionOpacityDisplaySx = { opacity: 0.9, display: "block" } as const;

export default function ReturnPage() {
  const { toast } = useToast();
  const [borrowers, setBorrowers] = useState<StaffActiveBorrowerSummary[]>([]);
  const [selectedStudentCode, setSelectedStudentCode] = useState<string | null>(null);
  const [detail, setDetail] = useState<StaffPatronActiveBorrowsResponse | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<BorrowerFilter>("all");
  const [loadingBorrowers, setLoadingBorrowers] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [returningId, setReturningId] = useState<string | null>(null);
  const [confirmRecord, setConfirmRecord] = useState<BorrowRecord | null>(null);
  const [condition, setCondition] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [scannerOpen, setScannerOpen] = useState(false);
  const [overdueGuideOpen, setOverdueGuideOpen] = useState(false);

  const [fineConfig, setFineConfig] = useState<any>(null);
  const [receiptRecord, setReceiptRecord] = useState<BorrowRecord | null>(null);
  const [receiptPatron, setReceiptPatron] = useState<{ full_name?: string | null; student_code?: string | null } | null>(null);
  const [unpaidFines, setUnpaidFines] = useState<any[]>([]);
  const [payingFineId, setPayingFineId] = useState<string | null>(null);
  const [pendingOrders, setPendingOrders] = useState<PendingPaymentOrder[]>([]);
  const [loadingPending, setLoadingPending] = useState(false);
  const [confirmingCode, setConfirmingCode] = useState<string | null>(null);
  const [reconcileOrders, setReconcileOrders] = useState<ReconcilePaymentOrder[]>([]);
  const [loadingReconcile, setLoadingReconcile] = useState(false);
  const [acknowledgingCode, setAcknowledgingCode] = useState<string | null>(null);
  const [qrSourceItem, setQrSourceItem] = useState<any | null>(null);
  const [qrOrder, setQrOrder] = useState<PaymentOrderResponse | null>(null);
  const [qrPatronInfo, setQrPatronInfo] = useState<{ name?: string; studentCode?: string }>({});
  const [activeTab, setActiveTab] = useState<"counter" | "fines" | "payments" | "reconcile">("counter");

  const showNotice = useCallback((type: "success" | "warning" | "error" | "info", msg: string, _duration?: number) => {
    toast(msg, type);
  }, [toast]);

  const showNoticeRef = useRef(showNotice);
  useEffect(() => {
    showNoticeRef.current = showNotice;
  }, [showNotice]);

  const loadBorrowers = useCallback(async () => {
    setLoadingBorrowers(true);
    setError("");
    try {
      const data = await api.getActiveBorrowers();
      setBorrowers(data.items);
      setSelectedStudentCode((current) => {
        if (current && data.items.some((item) => item.patron.student_code === current)) return current;
        return data.items[0]?.patron.student_code ?? null;
      });
    } catch (err: any) {
      setError(getErrorMessage(err) || "Không thể tải danh sách độc giả đang mượn");
    } finally {
      setLoadingBorrowers(false);
    }
  }, []);

  const loadPatronDetail = useCallback(async (studentCode: string) => {
    setLoadingDetail(true);
    setDetailError(null);
    setError("");
    try {
      const data = await api.getActiveBorrowsByStudentCode(studentCode);
      setDetail(data);
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Không thể tải sách đang mượn của độc giả";
      setDetail(null);
      setDetailError(msg);
      setError(msg);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  const loadUnpaidFines = useCallback(async () => {
    try {
      const rows = await api.getUnpaidFines();
      setUnpaidFines(rows);
    } catch {
      setUnpaidFines([]);
    }
  }, []);

  const loadPendingOrders = useCallback(async () => {
    setLoadingPending(true);
    try {
      const rows = await api.listPendingPaymentOrders(50);
      setPendingOrders(rows);
    } catch {
      setPendingOrders([]);
    } finally {
      setLoadingPending(false);
    }
  }, []);

  const loadReconcileOrders = useCallback(async () => {
    setLoadingReconcile(true);
    try {
      const res = await api.listReconcileOrders("reconcile_needed", 1, 50);
      setReconcileOrders(res.items || []);
    } catch {
      setReconcileOrders([]);
    } finally {
      setLoadingReconcile(false);
    }
  }, []);

  useEffect(() => {
    api.getBorrowConfig()
      .then((cfg) => setFineConfig(cfg.fine ?? null))
      .catch(() => setFineConfig(null));
    void loadUnpaidFines();
    void loadPendingOrders();
    void loadReconcileOrders();
  }, [loadUnpaidFines, loadPendingOrders, loadReconcileOrders]);

  useEffect(() => {
    loadBorrowers();
  }, [loadBorrowers]);

  useEffect(() => {
    if (selectedStudentCode) {
      loadPatronDetail(selectedStudentCode);
    } else {
      setDetail(null);
      setDetailError(null);
    }
  }, [selectedStudentCode, loadPatronDetail]);

  const searchedBorrowers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return borrowers.filter((borrower) =>
      !q || borrower.patron.student_code.toLowerCase().includes(q)
        || (borrower.patron.full_name || "").toLowerCase().includes(q),
    );
  }, [borrowers, search]);

  const borrowerGroups = useMemo(() => ({
    all: searchedBorrowers,
    overdue: searchedBorrowers.filter((borrower) => borrower.overdue_count > 0),
    active: searchedBorrowers.filter((borrower) => borrower.overdue_count === 0),
  }), [searchedBorrowers]);

  const totals = useMemo(() => ({
    borrowers: borrowers.length,
    books: borrowers.reduce((sum, item) => sum + item.total_borrowed, 0),
    overdue: borrowers.reduce((sum, item) => sum + item.overdue_count, 0),
  }), [borrowers]);

  const selectedBorrower = useMemo(
    () => borrowers.find((item) => item.patron.student_code === selectedStudentCode) ?? null,
    [borrowers, selectedStudentCode],
  );

  const selectedPatronDebts = useMemo(() => {
    if (!selectedStudentCode && !detail?.patron?.id) return [];
    return unpaidFines.filter(
      (f) =>
        (selectedStudentCode && f.patron?.student_code === selectedStudentCode) ||
        (detail?.patron?.id && f.patron_id === detail.patron.id) ||
        (detail?.patron?.id && f.patron?.id === detail.patron.id)
    );
  }, [unpaidFines, selectedStudentCode, detail?.patron?.id]);

  const totalPatronDebt = useMemo(() => {
    return selectedPatronDebts.reduce((sum, item) => {
      const fine = Number(item.total_due ?? item.total ?? ((Number(item.overdue_fine ?? item.fine_amount) || 0) + (Number(item.damage_fee) || 0))) || 0;
      return sum + fine;
    }, 0);
  }, [selectedPatronDebts]);

  const { can } = usePermission();
  const canUpdateBorrow = can("borrows", "update");

  const handlePayFine = async (recordId: string, paymentMethod: "cash" | "qr_code" = "cash") => {
    setPayingFineId(recordId);
    try {
      const res = await api.payFines([recordId], paymentMethod);
      if (res.activated && res.activated.length > 0) {
        showNoticeRef.current("success", "Đã thu phí thành công. Thẻ độc giả đã được tự động mở khóa!");
      } else {
        showNoticeRef.current("success", "Đã thu phí thành công.");
      }
      void loadUnpaidFines();
      void loadPendingOrders();
      await loadBorrowers();
      if (selectedStudentCode) await loadPatronDetail(selectedStudentCode);
    } catch (err: any) {
      showNoticeRef.current("error", getErrorMessage(err) || "Lỗi khi thu phí");
    } finally {
      setPayingFineId(null);
    }
  };

  const handleOpenQrPayment = async (item: any) => {
    if (!item?.patron?.id) {
      showNoticeRef.current("error", "Thiếu thông tin độc giả, không thể tạo mã thanh toán SePay");
      return;
    }
    try {
      const order = await api.createPaymentOrder({
        patron_id: item.patron?.id,
        record_ids: [item.record_id],
        payment_method: "sepay",
      });
      setQrPatronInfo({
        name: item.patron?.full_name || undefined,
        studentCode: item.patron?.student_code || undefined,
      });
      setQrOrder(order);
      setQrSourceItem(item);
    } catch (err: any) {
      showNoticeRef.current("error", getErrorMessage(err) || "Không thể tạo mã thanh toán SePay");
    }
  };

  const handleQrPaymentSuccess = async (orderCode: string) => {
    setQrOrder(null);
    setQrSourceItem(null);
    showNoticeRef.current("success", `Thanh toán SePay thành công! (Mã GD: ${orderCode})`);
    void loadUnpaidFines();
    void loadPendingOrders();
    await loadBorrowers();
    if (selectedStudentCode) await loadPatronDetail(selectedStudentCode);
  };

  const handleConfirmOrder = async (orderCode: string) => {
    setConfirmingCode(orderCode);
    try {
      const res = await api.confirmPaymentOrder(orderCode);
      if (res.activatedPatrons && res.activatedPatrons.length > 0) {
        showNoticeRef.current("success", `Đã xác nhận nhận tiền đơn ${orderCode}. Thẻ độc giả đã được mở khóa!`);
      } else {
        showNoticeRef.current("success", `Đã xác nhận nhận tiền đơn ${orderCode}, nợ đã được gạch.`);
      }
      void loadUnpaidFines();
      void loadPendingOrders();
      await loadBorrowers();
      if (selectedStudentCode) await loadPatronDetail(selectedStudentCode);
    } catch (err: any) {
      showNoticeRef.current("error", getErrorMessage(err) || "Xác nhận nhận tiền thất bại");
    } finally {
      setConfirmingCode(null);
    }
  };

  const handleAcknowledgeReconcile = async (orderCode: string, noteText: string) => {
    setAcknowledgingCode(orderCode);
    try {
      await api.acknowledgeReconcileOrder(orderCode, noteText);
      showNoticeRef.current("success", `Đã xác nhận hoàn tiền đơn ${orderCode}`);
      void loadReconcileOrders();
    } catch (err: any) {
      showNoticeRef.current("error", getErrorMessage(err) || "Xác nhận đối soát thất bại");
    } finally {
      setAcknowledgingCode(null);
    }
  };

  const openReturnPaymentOrder = async (records: BorrowRecord[]) => {
    const payable = records.filter((record) => {
      const total = Number(record.total_due ?? ((Number(record.fine_amount) || 0) + (Number(record.damage_fee) || 0)));
      return !record.fine_paid && total > 0;
    });
    if (payable.length === 0) return false;

    try {
      const order = await api.createPaymentOrder({
        patron_id: payable[0].patron_id,
        record_ids: payable.map((record) => record.id),
        payment_method: "sepay",
      });
      setQrPatronInfo({
        name: detail?.patron.full_name || detail?.patron.student_code || undefined,
        studentCode: detail?.patron.student_code || undefined,
      });
      setQrOrder(order);
      return true;
    } catch (err) {
      const reason = getErrorMessage(err);
      showNoticeRef.current("warning", "Đã trả sách nhưng không tạo được QR SePay. Có thể thử lại trong Sổ nợ." + (reason ? " " + reason : ""));
      return false;
    }
  };

  const handleReturnRecord = async (payment?: {
    isPaidImmediately: boolean;
    paymentMethod: "cash" | "qr_code";
    isProxyReturn?: boolean;
    proxyReturnerInfo?: string;
    patronOutside?: boolean;
  }) => {
    if (!confirmRecord) return;
    setReturningId(confirmRecord.id);
    setError("");
    const isQr = payment?.paymentMethod === "qr_code" && (payment?.isPaidImmediately ?? true);
    try {
      const result = await api.staffReturnBorrowRecord(confirmRecord.id, note || null, condition || "good", {
        is_paid_immediately: isQr ? false : (payment?.isPaidImmediately ?? true),
        payment_method: payment?.paymentMethod ?? "cash",
        is_proxy_return: payment?.isProxyReturn ?? false,
        proxy_returner_info: payment?.proxyReturnerInfo || null,
        patron_outside: payment?.patronOutside ?? (detail?.inside === false),
      });
      showNoticeRef.current("success", "Trả sách thành công");
      setCondition("");
      setNote("");
      setConfirmRecord(null);

      const returnedRec = result.record;
      const openedQr = isQr && returnedRec ? await openReturnPaymentOrder([returnedRec]) : false;
      if (!openedQr) {
        setReceiptPatron(detail?.patron ? { full_name: detail.patron.full_name, student_code: detail.patron.student_code } : null);
        setReceiptRecord(returnedRec ?? null);
      }

      void loadUnpaidFines();
      await loadBorrowers();
      if (selectedStudentCode) await loadPatronDetail(selectedStudentCode);
    } catch (err: any) {
      showNoticeRef.current("error", getErrorMessage(err) || "Trả sách thất bại");
    } finally {
      setReturningId(null);
    }
  };

  const handleBatchComplete = async (qrRecords?: BorrowRecord[]) => {
    if (qrRecords?.length) {
      setScannerOpen(false);
      await openReturnPaymentOrder(qrRecords);
    }
    void loadUnpaidFines();
    await loadBorrowers();
    if (selectedStudentCode) await loadPatronDetail(selectedStudentCode);
  };

  const headerActions = selectedStudentCode ? (
    <LibIuhButton
      variant="outlined"
      size="small"
      onClick={() => { setSelectedStudentCode(null); setDetail(null); }}
      sx={buttonOutlinedColorBorderColorSx}
    >
      Hủy chọn
    </LibIuhButton>
  ) : null;

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPageHeader
        title="Trả sách"
        icon={ReturnIcon}
        onRefresh={loadBorrowers}
        actions={headerActions}
      />
<LibIuhPageBody>
<OperatorPresenceGate>

      <ReturnMetricsBar totals={totals} />

      {error ? (
        <Slide direction="down" in={!!error} timeout={250}>
          <LibIuhAlert
            severity={getAlertSeverity(error)}
            onClose={() => setError("")}
            sx={{ animation: `${slideInRight} 0.25s ease-out`, borderRadius: 2 }}
          >
            <LibIuhAlertTitle>{getAlertTitle(error)}</LibIuhAlertTitle>
            {error}
          </LibIuhAlert>
        </Slide>
      ) : null}

      <LibIuhFilterTabs
        value={activeTab}
        onChange={setActiveTab}
        label="Chức năng quầy trả sách"
        options={[
          { value: "counter", label: "Quầy trả sách" },
          { value: "fines", label: "Sổ nợ phí phạt", count: unpaidFines.length, tone: "error" },
          { value: "payments", label: "Đơn SePay chờ đối soát", count: pendingOrders.length, tone: "warning" },
          { value: "reconcile", label: "Đối soát hoàn tiền", count: reconcileOrders.length, tone: "warning" },
        ]}
      />

      {/* TAB 0: QUẦY TRẢ SÁCH (Check-in) */}
      {activeTab === "counter" && (
        <LibIuhGrid container spacing={2}>
          <LibIuhGrid size={{ xs: 12, md: 5, lg: 4 }}>
            <ReturnBorrowerList
              filteredBorrowers={borrowerGroups[filter]}
              filterCounts={{
                all: borrowerGroups.all.length,
                overdue: borrowerGroups.overdue.length,
                active: borrowerGroups.active.length,
              }}
              selectedStudentCode={selectedStudentCode}
              onSelectBorrower={setSelectedStudentCode}
              search={search}
              onSearchChange={setSearch}
              filter={filter}
              onFilterChange={setFilter}
              loading={loadingBorrowers}
              selectedBorrower={selectedBorrower}
              onOpenScanner={() => setScannerOpen(true)}
              onOpenOverdueGuide={() => setOverdueGuideOpen(true)}
            />
          </LibIuhGrid>

          <LibIuhGrid size={{ xs: 12, md: 7, lg: 8 }}>
            <LibIuhStack spacing={2}>
              {/* Cảnh báo nợ nếu độc giả đang chọn có phí phạt chưa nộp */}
              {selectedPatronDebts.length > 0 && (
                <LibIuhAlert
                  severity="error"
                  variant="filled"
                  icon={<WarningAmberIcon />}
                  sx={alertFilledBorderRadiusAlignItemsSx}
                  action={
                    <LibIuhCenteredStack direction="row" spacing={1}>
                      <LibIuhButton
                        size="small"
                        variant="contained"
                        onClick={() => void handlePayFine(selectedPatronDebts[0].record_id || selectedPatronDebts[0].id, "cash")}
                        disabled={!canUpdateBorrow || !!payingFineId}
                        sx={buttonContainedColorFontWeightSx}
                      >
                        Thu tiền mặt ({totalPatronDebt.toLocaleString("vi-VN")} đ)
                      </LibIuhButton>
                      <LibIuhButton
                        size="small"
                        variant="outlined"
                        onClick={() => void handleOpenQrPayment(selectedPatronDebts[0])}
                        disabled={!canUpdateBorrow}
                        sx={buttonOutlinedColorFontWeightSx}
                      >
                        Tạo mã SePay
                      </LibIuhButton>
                    </LibIuhCenteredStack>
                  }
                >
                  <LibIuhBoldText variant="subtitle2">
                    Độc giả đang có {selectedPatronDebts.length} khoản nợ chưa thanh toán (Tổng: {totalPatronDebt.toLocaleString("vi-VN")} đ)
                  </LibIuhBoldText>
                  <LibIuhTypography variant="caption" sx={typographyCaptionOpacityDisplaySx}>
                    Chính sách: Độc giả phải thanh toán 100% nợ trước khi có thể mượn sách mới.
                  </LibIuhTypography>
                </LibIuhAlert>
              )}

              <ReturnActiveBorrows
                selectedBorrower={selectedBorrower}
                detail={detail}
                detailError={detailError}
                loadingDetail={loadingDetail}
                returningId={returningId}
                onConfirmReturn={(record) => {
                  setConfirmRecord(record);
                  setCondition(record.copy?.condition || "good");
                  setNote("");
                }}
              />
            </LibIuhStack>
          </LibIuhGrid>
        </LibIuhGrid>
      )}

      {/* TAB 1: SỔ NỢ PHÍ PHẠT TOÀN THƯ VIỆN */}
      {activeTab === "fines" && (
        <FinesLedger
          items={unpaidFines}
          payingFineId={payingFineId}
          canUpdateBorrow={canUpdateBorrow}
          onRefresh={() => void loadUnpaidFines()}
          onPayCash={(recordId) => void handlePayFine(recordId, "cash")}
          onOpenQr={(item) => void handleOpenQrPayment(item)}
        />
      )}

      {/* TAB 2: ĐƠN SEPAY CHỜ XỬ LÝ / ĐỐI SOÁT */}
      {activeTab === "payments" && (
        <PendingPaymentOrders
          items={pendingOrders}
          loading={loadingPending}
          confirmingCode={confirmingCode}
          canUpdateBorrow={canUpdateBorrow}
          onRefresh={() => void loadPendingOrders()}
          onConfirm={(orderCode) => void handleConfirmOrder(orderCode)}
        />
      )}

      {/* TAB 3: ĐỐI SOÁT HOÀN TIỀN */}
      {activeTab === "reconcile" && (
        <ReconcilePaymentOrders
          items={reconcileOrders}
          loading={loadingReconcile}
          acknowledgingCode={acknowledgingCode}
          canUpdateBorrow={canUpdateBorrow}
          onRefresh={() => void loadReconcileOrders()}
          onAcknowledge={(orderCode, noteText) => void handleAcknowledgeReconcile(orderCode, noteText)}
        />
      )}

      <ReturnScannerDialog
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        detail={detail}
        fineConfig={fineConfig}
        onBatchComplete={handleBatchComplete}
        showNotice={(type, msg, duration) => showNoticeRef.current(type, msg, duration)}
      />

      <ReturnConfirmDialog
        record={confirmRecord}
        detail={detail}
        condition={condition}
        note={note}
        fineConfig={fineConfig}
        onConditionChange={setCondition}
        onNoteChange={setNote}
        onClose={() => { setConfirmRecord(null); setCondition(""); setNote(""); }}
        onConfirm={handleReturnRecord}
        loading={!!returningId}
      />

      <DynamicQrPaymentDialog
        open={!!qrOrder}
        order={qrOrder}
        patronName={qrPatronInfo.name}
        studentCode={qrPatronInfo.studentCode}
        onClose={() => { setQrOrder(null); setQrSourceItem(null); }}
        onSuccess={handleQrPaymentSuccess}
        onRegenerate={() => { if (qrSourceItem) void handleOpenQrPayment(qrSourceItem); }}
      />

      <ReturnReceipt
        record={receiptRecord}
        patron={receiptPatron}
        onClose={() => {
          setReceiptRecord(null);
          setReceiptPatron(null);
        }}
      />

      <LibIuhOverdueGuideModal
        open={overdueGuideOpen}
        onClose={() => setOverdueGuideOpen(false)}
      />

</OperatorPresenceGate>
    </LibIuhPageBody>
</LibIuhStack>
  );
}
