"use client";
import type { UserPublic } from "@/interface/Iauth";
import type { AccessLogPublic } from "@/interface/Iaccess";
import type { BorrowRecord } from "@/interface/Iborrow";
import type { PatronPublic, PatronUpdate } from "@/interface/Ipatrons";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import LibIuhPersonDetail from "@/shared/LibIuhPersonDetail";
import PatronTrustMeter from "@/app/(dashboard)/_components/PatronTrustMeter";
import type { PatronTrustAssessment } from "@/interface/Iborrow";



import { LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhChip, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhLinearProgress, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTab, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTableRow, LibIuhTabs, LibIuhTextField, LibIuhTypography, LibIuhFlexibleBox, LibIuhCenteredStack } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarTodayIcon from "@mui/icons-material/CalendarTodayOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import MailIcon from "@mui/icons-material/MailOutlined";
import PhoneIcon from "@mui/icons-material/PhoneOutlined";
import SchoolIcon from "@mui/icons-material/SchoolOutlined";
import UpdateOutlinedIcon from "@mui/icons-material/UpdateOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import LocationOnIcon from "@mui/icons-material/LocationOnOutlined";
import VerifiedIcon from "@mui/icons-material/VerifiedOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import LibIuhMultiAngleCapture from "@/shared/LibIuhMultiAngleCapture";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import { useToast } from "@/lib/toast-context";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import {
  mapEnrollError,
  extractFailedAngles,
  buildAngleErrorMessage,
} from "@/lib/face-enroll-errors";
import { initials, formatDate, formatDateTime, statusLabel, statusColor } from "@/lib/utils";
import type { CaptureAngle } from "@/shared/LibIuhMultiAngleCapture";

const stackAlignItemsPySx = { alignItems: "flex-start", py: 1 } as const;
const boxColorMtSx = { color: "text.secondary", mt: 0.3, minWidth: 20 } as const;
const typographyCaptionTextTransformLetterSpacingSx = { textTransform: "uppercase", letterSpacing: 0.5 } as const;
const typographyBody2FontWeightWordBreakSx = { fontWeight: 600, wordBreak: "break-word" } as const;
const stackFlexWrapSx = { flexWrap: "wrap" } as const;
const personIconFontSizeSx = { fontSize: 56 } as const;
const alertFontWeightSx = { fontWeight: 600 } as const;
const dialogTitleMPxSx = { m: 0, px: 3, py: 2 } as const;
const avatarBgcolorWidthSx = { bgcolor: "primary.main", width: 44, height: 44 } as const;
const typographyH6FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.25 } as const;
const dialogContentPxPySx = { px: 3, py: 2.5 } as const;
const alertMtSx = { mt: 2 } as const;
const stackPtSx = { pt: 1 } as const;

const CAMERA_LABELS: Record<string, string> = {
  entry_gate: "Cổng vào",
  exit_gate: "Cổng ra",
  kiosk: "Kiosk",
  web_login: "Đăng nhập web",
};

function borrowStatus(record: BorrowRecord) {  const overdue = record.status === "borrowed" && new Date(record.due_at) < new Date();
  if (record.status === "returned") return { label: "Đã trả", color: "default" as const };
  if (overdue) return { label: "Quá hạn", color: "error" as const };
  return { label: "Đang mượn", color: "success" as const };
}

function MetaRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsPySx}>
      <LibIuhBox sx={boxColorMtSx}>{icon}</LibIuhBox>
      <LibIuhFlexibleBox>
        <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionTextTransformLetterSpacingSx}>
          {label}
        </LibIuhTypography>
        <LibIuhTypography variant="body2" sx={typographyBody2FontWeightWordBreakSx}>
          {value || "-"}
        </LibIuhTypography>
      </LibIuhFlexibleBox>
    </LibIuhStack>
  );
}

export default function PatronDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { can, loading: permLoading } = usePermission();
  const canReadPatron = can("patrons", "read");
  const canUpdatePatron = can("patrons", "update");
  const canDeletePatron = can("patrons", "delete");
  const canApproveOrUpdatePatron = can("patrons", "approve") || canUpdatePatron;
  const canEnrollFace = can("ai_tools", "create");

  const [patron, setPatron] = useState<PatronPublic | null>(null);
  const [loading, setLoading] = useState(true);
  const [logs, setLogs] = useState<AccessLogPublic[]>([]);
  const [logsTotal, setLogsTotal] = useState(0);
  const [logsSkip, setLogsSkip] = useState(0);
  const logsLimit = 20;
  const [borrows, setBorrows] = useState<BorrowRecord[]>([]);
  const [trustAssessment, setTrustAssessment] = useState<PatronTrustAssessment | null>(null);
  const [tab, setTab] = useState(0);

  const [editForm, setEditForm] = useState<PatronUpdate>({});
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [showRestore, setShowRestore] = useState(false);
  const [restoreConfirmText, setRestoreConfirmText] = useState("");
  const [showEnroll, setShowEnroll] = useState(false);
  const { toast } = useToast();
  const enrollTask = useTaskSSE(120000);
  const [consent, setConsent] = useState(false);
  const [enrollError, setEnrollError] = useState("");
  const [enrollSuccess, setEnrollSuccess] = useState("");
  const [enrollLoading, setEnrollLoading] = useState(false);

  const loadPatron = useCallback(async () => {
    try {
      const data = await api.getPatron(id);
      setPatron(data);
    } catch {
      setPatron(null);
    }
  }, [id]);

  const loadLogs = useCallback(async () => {
    try {
      const data = await api.getAccessLogs({ patronId: id, skip: logsSkip, limit: logsLimit });
      setLogs(data.items);
      setLogsTotal(data.total);
    } catch {
      setLogs([]);
      setLogsTotal(0);
    }
  }, [id, logsSkip]);

  const loadBorrows = useCallback(async () => {
    try {
      const data = await api.getBorrowHistory({ patronId: id });
      setBorrows(data);
    } catch {
      setBorrows([]);
    }
  }, [id]);

  useEffect(() => {
    if (permLoading) return;
    if (!canReadPatron) {
      setPatron(null);
      setLoading(false);
      return;
    }
    (async () => {
      setLoading(true);
      await loadPatron();
      api.getPatronTrust(id).then(setTrustAssessment).catch(() => setTrustAssessment(null));
      setLoading(false);
    })();
  }, [loadPatron, permLoading, canReadPatron]);

  const openEdit = () => {
    if (!patron) return;
    setEditForm({
      full_name: patron.full_name,
      class_name: patron.class_name || undefined,
      identity_number: patron.identity_number || undefined,
      email: patron.email || undefined,
      phone: patron.phone || undefined,
      membership_expiry: patron.membership_expiry,
      status: patron.status,
      course: patron.course || undefined,
    });
    setShowEdit(true);
  };

  const handleEdit = async () => {
    if (!patron) return;
    await api.updatePatron(patron.id, editForm);
    setShowEdit(false);
    toast.success("Đã cập nhật thông tin độc giả.");
    await loadPatron();
  };

  const handleRenew = async () => {
    if (!patron) return;
    const next = new Date(patron.membership_expiry);
    if (next < new Date()) next.setTime(Date.now());
    next.setFullYear(next.getFullYear() + 1);
    await api.updatePatron(patron.id, { membership_expiry: next.toISOString().split("T")[0] });
    toast.success("Đã gia hạn thẻ thêm 1 năm.");
    await loadPatron();
  };

  const handleDelete = async () => {
    if (!patron || deleteConfirmText !== "XÓA") return;
    try {
      await api.deletePatron(patron.id);
      toast.success(`Đã xóa độc giả ${patron.full_name}`);
      router.push("/patrons");
    } catch (err: any) {
      if (err?.response?.status === 404) {
        toast.error("Độc giả không tồn tại hoặc đã bị xóa.");
        router.push("/patrons");
      } else {
        toast.error(`Xóa thất bại: ${getErrorMessage(err) || "Lỗi không xác định"}`);
      }
    }
  };

  const handleRestore = async () => {
    if (!patron || restoreConfirmText !== "KHÔI PHỤC") return;
    try {
      await api.restorePatron(patron.id);
      setShowRestore(false);
      setRestoreConfirmText("");
      toast.success("Đã khôi phục độc giả.");
      await loadPatron();
    } catch (err: any) {
      toast.error(`Khôi phục thất bại: ${getErrorMessage(err) || "Lỗi không xác định"}`);
    }
  };

  const handleEnroll = async (files: Record<CaptureAngle, File>) => {
    if (!patron) return;
    setEnrollLoading(true);
    setEnrollError("");
    setEnrollSuccess("");
    try {
      const res = await api.enrollPatronFaceBatch(patron.id, {
        frontal: files.frontal,
        right: files.right,
        left: files.left,
        down: files.down,
      });
      // Enroll chạy bất đồng bộ trên worker: chờ job hoàn tất qua SSE rồi mới báo kết quả
      if (res?.job_id) {
        enrollTask.start(res.job_id);
      } else {
        finishEnrollSuccess();
        await loadPatron();
      }
    } catch (err: any) {
      setEnrollLoading(false);
      const message = mapEnrollError(
        err?.response?.data?.error || err?.response?.data?.detail,
        getErrorMessage(err) || "Đăng ký thất bại."
      );
      setEnrollError(message);
      toast(message, "error");
    }
  };

  const finishEnrollSuccess = () => {
    setEnrollSuccess("Đăng ký khuôn mặt thành công.");
    setShowEnroll(false);
    setConsent(false);
    setEnrollLoading(false);
  };

  // Lắng nghe kết quả job enroll từ SSE: thành công mới reload (has_face) và toast
  useEffect(() => {
    const s = enrollTask.state.status;
    if (s === "SUCCESS") {
      enrollTask.reset();
      finishEnrollSuccess();
      toast("Đăng ký khuôn mặt thành công.", "success");
      loadPatron();
    } else if (s === "FAILURE" || s === "ERROR" || s === "TIMEOUT") {
      enrollTask.reset();
      setEnrollLoading(false);
      // Ưu tiên hiện rõ góc nào lỗi để chụp lại, thay vì câu chung "N angle(s) failed"
      const failedAngles = extractFailedAngles(enrollTask.state.result);
      const message =
        failedAngles.length > 0
          ? `${buildAngleErrorMessage(failedAngles, "Đăng ký khuôn mặt thất bại.")} Toàn bộ đã được rollback, vui lòng chụp lại các góc lỗi.`
          : mapEnrollError(enrollTask.state.error, "Đăng ký khuôn mặt thất bại.");
      setEnrollError(message);
      toast(message, "error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enrollTask.state.status]);

  const logsPageCount = Math.max(1, Math.ceil(logsTotal / logsLimit));
  const logsCurrentPage = Math.floor(logsSkip / logsLimit) + 1;
  const activeBorrowCount = useMemo(() => borrows.filter((item) => item.status === "borrowed").length, [borrows]);
  const overdueCount = useMemo(() => borrows.filter((item) => item.status === "borrowed" && new Date(item.due_at) < new Date()).length, [borrows]);
  const expired = !patron ? false : new Date(patron.membership_expiry) < new Date();

  const headerActions = patron ? (
    patron.status === "deleted" ? (
      <LibIuhButton variant="contained" color="success" disabled={!canUpdatePatron} title={!canUpdatePatron ? getPermissionDeniedReason("patrons", "update") : undefined} onClick={() => setShowRestore(true)}>
        Khôi phục
      </LibIuhButton>
    ) : (
      <LibIuhStack direction="row" spacing={1} sx={stackFlexWrapSx}>
        <LibIuhButton variant="contained" color="warning" data-appearance="solid" startIcon={<EditOutlinedIcon />} disabled={!canUpdatePatron} title={!canUpdatePatron ? getPermissionDeniedReason("patrons", "update") : undefined} onClick={openEdit}>Chỉnh sửa thông tin</LibIuhButton>
        <LibIuhButton variant="outlined" startIcon={<UpdateOutlinedIcon />} disabled={!canApproveOrUpdatePatron} title={!canApproveOrUpdatePatron ? getPermissionDeniedReason("patrons", "approve") : undefined} onClick={handleRenew}>
          Gia hạn
        </LibIuhButton>
        <LibIuhButton
          variant={patron.has_face ? "outlined" : "contained"}
          color={patron.has_face ? "primary" : "success"}
          startIcon={<PhotoCameraOutlinedIcon />}
          disabled={!canEnrollFace}
          title={!canEnrollFace ? getPermissionDeniedReason("ai_tools", "create") : undefined}
          onClick={() => setShowEnroll(true)}
        >
          {patron.has_face ? "Cập nhật khuôn mặt" : "Đăng ký khuôn mặt"}
        </LibIuhButton>
        <LibIuhButton color="error" variant="outlined" startIcon={<DeleteOutlineOutlinedIcon />} disabled={!canDeletePatron} title={!canDeletePatron ? getPermissionDeniedReason("patrons", "delete") : undefined} onClick={() => setShowDelete(true)}>
          Xóa
        </LibIuhButton>
      </LibIuhStack>
    )
  ) : null;

  return (
    <LibIuhLoadingOverlay loading={loading} message="Đang tải hồ sơ độc giả...">
      {!patron ? (
        <LibIuhEmptyState
          icon={<PersonIcon sx={personIconFontSizeSx} />}
          title="Không tìm thấy độc giả"
          description="Độc giả có thể đã bị xóa hoặc ID không hợp lệ."
          action={
            <LibIuhButton variant="contained" startIcon={<PersonIcon />} onClick={() => router.push("/patrons")}>
              Quay lại danh sách
            </LibIuhButton>
          }
        />
      ) : (
        <LibIuhStack spacing={3}>
          <LibIuhPageHeader
            backHref="/patrons"
            title="Chi tiết độc giả"
            icon={PersonIcon}
            actions={headerActions}
          />
<LibIuhPageBody>

          {patron.status === "deleted" && <LibIuhAlert severity="error" sx={alertFontWeightSx}>Độc giả này đã bị xóa. Dữ liệu sẽ được giữ lại và có thể khôi phục.</LibIuhAlert>}
          {patron.status === "inactive" && <LibIuhAlert severity="warning" sx={alertFontWeightSx}>Thẻ độc giả đang bị tạm khóa.</LibIuhAlert>}
          {expired && <LibIuhAlert severity="warning" sx={alertFontWeightSx}>Thẻ độc giả đã hết hạn. Vui lòng gia hạn để tiếp tục sử dụng.</LibIuhAlert>}
          {enrollSuccess && <LibIuhAlert severity="success">{enrollSuccess}</LibIuhAlert>}

          <PatronTrustMeter assessment={trustAssessment} />

          <LibIuhPersonDetail key={patron.id} linkedPatronId={patron.id} user={{ ...patron, email: patron.email || "", role: "patron" } as UserPublic} />

          {/* Face enrollment dialog */}
          <LibIuhDialog open={showEnroll} onClose={() => { setShowEnroll(false); setEnrollError(""); setConsent(false); }} fullWidth maxWidth="md">
            <LibIuhDialogTitle sx={dialogTitleMPxSx}>
              <LibIuhCenteredStack direction="row" spacing={1.5}>
                <LibIuhAvatar sx={avatarBgcolorWidthSx}>
                  <FaceRetouchingNaturalOutlinedIcon />
                </LibIuhAvatar>
                <LibIuhFlexibleBox>
                  <LibIuhTypography variant="h6" sx={typographyH6FontWeightLineHeightSx}>
                    {patron.has_face ? "Cập nhật khuôn mặt" : "Đăng ký khuôn mặt 4 góc"}
                  </LibIuhTypography>
                  <LibIuhTypography variant="body2" color="text.secondary">
                    {patron.full_name} · MSSV {patron.student_code} · Chụp đủ các góc để tăng độ chính xác khi nhận diện
                  </LibIuhTypography>
                </LibIuhFlexibleBox>
                <LibIuhIconButton aria-label="Đóng" onClick={() => { setShowEnroll(false); setEnrollError(""); setConsent(false); }}>
                  <CloseIcon />
                </LibIuhIconButton>
              </LibIuhCenteredStack>
            </LibIuhDialogTitle>
            <LibIuhDialogContent dividers sx={dialogContentPxPySx}>
              <LibIuhMultiAngleCapture consent={consent} setConsent={setConsent} onFilesReady={handleEnroll} />
              {enrollError && <LibIuhAlert severity="error" sx={alertMtSx}>{enrollError}</LibIuhAlert>}
              {enrollLoading && <LibIuhAlert severity="info" sx={alertMtSx}>Đang xử lý khuôn mặt trên máy chủ, vui lòng chờ...</LibIuhAlert>}
            </LibIuhDialogContent>
          </LibIuhDialog>

          {/* Edit dialog */}
          <LibIuhDialog open={showEdit} onClose={() => setShowEdit(false)} fullWidth maxWidth="sm">
            <LibIuhDialogTitle>Sửa độc giả</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2} sx={stackPtSx}>
                <LibIuhTextField label="Họ tên" value={editForm.full_name || ""} onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })} fullWidth />
                <LibIuhTextField label="Lớp" value={editForm.class_name || ""} onChange={(e) => setEditForm({ ...editForm, class_name: e.target.value })} fullWidth />
                <LibIuhTextField label="Khóa học" value={editForm.course || ""} onChange={(e) => setEditForm({ ...editForm, course: e.target.value })} fullWidth />
                <LibIuhTextField label="CCCD/CMND" value={editForm.identity_number || ""} onChange={(e) => setEditForm({ ...editForm, identity_number: e.target.value })} fullWidth />
                <LibIuhTextField label="Email" value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} fullWidth />
                <LibIuhTextField label="Số điện thoại" value={editForm.phone || ""} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} fullWidth />
                <LibIuhTextField label="Hạn thẻ" type="date" value={editForm.membership_expiry || ""} onChange={(e) => setEditForm({ ...editForm, membership_expiry: e.target.value })} fullWidth slotProps={{ inputLabel: { shrink: true } }} />
                <LibIuhTextField select label="Trạng thái" value={editForm.status || "active"} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })} fullWidth>
                  <LibIuhMenuItem value="active">Đang hoạt động</LibIuhMenuItem>
                  <LibIuhMenuItem value="inactive">Tạm khóa</LibIuhMenuItem>
                </LibIuhTextField>
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => setShowEdit(false)}>Hủy</LibIuhButton>
              <LibIuhButton variant="contained" onClick={handleEdit}>Lưu</LibIuhButton>
            </LibIuhDialogActions>
          </LibIuhDialog>

          {/* Delete dialog */}
          <LibIuhDialog open={showDelete} onClose={() => { setShowDelete(false); setDeleteConfirmText(""); }} fullWidth maxWidth="xs">
            <LibIuhDialogTitle>Xóa độc giả?</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2}>
                <LibIuhTypography color="text.secondary">
                  Hồ sơ <strong>{patron.full_name}</strong> sẽ bị xóa khỏi danh sách độc giả.
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Nhập <strong>XÓA</strong> để xác nhận:
                </LibIuhTypography>
                <LibIuhTextField value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} placeholder="Nhập XÓA" size="small" autoFocus fullWidth />
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => { setShowDelete(false); setDeleteConfirmText(""); }}>Hủy</LibIuhButton>
              <LibIuhButton color="error" variant="contained" onClick={handleDelete} disabled={deleteConfirmText !== "XÓA"}>Xóa vĩnh viễn</LibIuhButton>
            </LibIuhDialogActions>
          </LibIuhDialog>

          {/* Restore dialog */}
          <LibIuhDialog open={showRestore} onClose={() => { setShowRestore(false); setRestoreConfirmText(""); }} fullWidth maxWidth="xs">
            <LibIuhDialogTitle>Khôi phục độc giả?</LibIuhDialogTitle>
            <LibIuhDialogContent>
              <LibIuhStack spacing={2}>
                <LibIuhTypography color="text.secondary">
                  Khôi phục hồ sơ <strong>{patron.full_name}</strong>? Nếu thẻ đã hết hạn, hạn thẻ sẽ được tự động gia hạn 1 năm.
                </LibIuhTypography>
                <LibIuhTypography variant="body2" color="text.secondary">
                  Nhập <strong>KHÔI PHỤC</strong> để xác nhận:
                </LibIuhTypography>
                <LibIuhTextField value={restoreConfirmText} onChange={(e) => setRestoreConfirmText(e.target.value)} placeholder="Nhập KHÔI PHỤC" size="small" autoFocus fullWidth />
              </LibIuhStack>
            </LibIuhDialogContent>
            <LibIuhDialogActions>
              <LibIuhButton onClick={() => { setShowRestore(false); setRestoreConfirmText(""); }}>Hủy</LibIuhButton>
              <LibIuhButton color="success" variant="contained" onClick={handleRestore} disabled={restoreConfirmText !== "KHÔI PHỤC"}>Khôi phục</LibIuhButton>
            </LibIuhDialogActions>
          </LibIuhDialog>
        </LibIuhPageBody>
</LibIuhStack>
      )}
    </LibIuhLoadingOverlay>
  );
}
