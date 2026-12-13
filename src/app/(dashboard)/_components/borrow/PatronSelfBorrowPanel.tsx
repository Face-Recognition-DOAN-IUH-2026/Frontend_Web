"use client";

import React, { useCallback, useEffect, useState } from "react";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import {
  LibIuhAlert,
  LibIuhAlertTitle,
  LibIuhBox,
  LibIuhButton,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTextField,
  LibIuhTypography,
  LibIuhSpacedStack,
} from "@/shared/primitives";
import BookRecommendations from "@/app/(dashboard)/_components/BookRecommendations";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhPageBody from "@/shared/LibIuhPageBody";
import api, { getErrorMessage } from "@/lib/api-client";
import { useAuth } from "@/lib/auth-context";
import { usePermission } from "@/lib/permission-context";
import { useToast } from "@/lib/toast-context";
import type { BorrowResponse } from "@/interface/Iborrow";

interface PresenceState {
  inside: boolean;
  is_expired: boolean;
  last_entry_at: string | null;
}

export default function PatronSelfBorrowPanel() {
  const { user } = useAuth();
  const { can } = usePermission();
  const { toast } = useToast();

  const canCreateBorrow = can("borrows", "create");
  const studentCode = (user as any)?.student_code || (user as any)?.studentCode || "";

  const [presence, setPresence] = useState<PresenceState | null>(null);
  const [checkingPresence, setCheckingPresence] = useState(true);
  const [barcode, setBarcode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [lastBorrow, setLastBorrow] = useState<BorrowResponse | null>(null);

  const checkPresence = useCallback(async () => {
    setCheckingPresence(true);
    try {
      const res = await api.getMyOperatorPresence();
      setPresence({
        inside: Boolean(res?.inside),
        is_expired: Boolean(res?.is_expired),
        last_entry_at: res?.last_entry_at ?? null,
      });
    } catch {
      setPresence(null);
    } finally {
      setCheckingPresence(false);
    }
  }, []);

  useEffect(() => {
    void checkPresence();
  }, [checkPresence]);

  const handleSubmit = async (rawCode?: string) => {
    const code = (rawCode ?? barcode).trim();
    if (!code) {
      setError("Vui lòng nhập hoặc quét mã vạch bản sao sách (ví dụ: LIB-...).");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await api.borrowBook(code);
      setLastBorrow(res);
      setBarcode("");
      toast(res.message || "Tự mượn sách thành công!", "success");
    } catch (err) {
      const msg = getErrorMessage(err) || "Không thể mượn sách. Vui lòng thử lại.";
      setError(msg);
      toast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (!canCreateBorrow) {
    return (
      <LibIuhStack>
        <LibIuhPageHeader title="Tự mượn sách" icon={MenuBookOutlinedIcon} />
        <LibIuhPageBody>
          <LibIuhAlert severity="warning">
            <LibIuhAlertTitle>Chưa được cấp quyền tự mượn sách</LibIuhAlertTitle>
            Tài khoản của bạn hiện chưa có quyền <strong>borrows.create</strong>. Vui lòng liên hệ thủ thư để được hỗ trợ hoặc cấp quyền.
          </LibIuhAlert>
        </LibIuhPageBody>
      </LibIuhStack>
    );
  }

  const isInside = presence?.inside === true;

  return (
    <LibIuhStack>
      <LibIuhPageHeader
        title="Tự mượn sách"
        subtitle="Quét hoặc nhập mã vạch bản sao sách đang cầm trên tay để mượn nhanh không cần qua quầy"
        icon={MenuBookOutlinedIcon}
        actions={
          <LibIuhButton
            variant="outlined"
            startIcon={<RefreshOutlinedIcon />}
            onClick={checkPresence}
            disabled={checkingPresence}
            sx={{ textTransform: "none", borderRadius: "4px" }}
          >
            Kiểm tra hiện diện
          </LibIuhButton>
        }
      />

      <LibIuhPageBody>
        <LibIuhStack spacing={2.5} sx={{ maxWidth: 860 }}>
          {checkingPresence ? (
            <LibIuhPaper variant="outlined" sx={{ p: 3 }}>
              <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <LibIuhCircularProgress size={20} />
                <LibIuhTypography variant="body2" color="text.secondary">
                  Đang kiểm tra trạng thái hiện diện tại thư viện...
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhPaper>
          ) : isInside ? (
            <LibIuhAlert severity="success" icon={<CheckCircleOutlineIcon />}>
              <LibIuhAlertTitle>Đang có mặt trong thư viện</LibIuhAlertTitle>
              Bạn đã sẵn sàng tự mượn sách bằng mã vạch bản sao (<code>LIB-...</code>).
            </LibIuhAlert>
          ) : (
            <LibIuhAlert severity="warning" icon={<WarningAmberOutlinedIcon />}>
              <LibIuhAlertTitle>
                {presence?.is_expired
                  ? "Phiên hiện diện tại thư viện đã hết hạn"
                  : "Bạn chưa quét cổng vào thư viện"}
              </LibIuhAlertTitle>
              Vui lòng quét khuôn mặt hoặc thẻ tại cổng vào để xác nhận hiện diện trước khi tự mượn sách.
            </LibIuhAlert>
          )}

          <LibIuhPaper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
            <LibIuhStack spacing={2}>
              <LibIuhSpacedStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <LibIuhTypography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Quét hoặc nhập mã vạch bản sao
                </LibIuhTypography>
                <LibIuhChip size="small" color="primary" variant="outlined" label="Bắt buộc mã vạch" />
              </LibIuhSpacedStack>

              <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <LibIuhTextField
                  fullWidth
                  label="Mã vạch bản sao (VD: LIB-978604...-001)"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !submitting && isInside) {
                      void handleSubmit();
                    }
                  }}
                  disabled={submitting || !isInside}
                  placeholder="Quét bằng đầu đọc hoặc nhập tay..."
                />
                <LibIuhButton
                  variant="contained"
                  onClick={() => void handleSubmit()}
                  disabled={submitting || !isInside || !barcode.trim()}
                  sx={{ minWidth: 140, whiteSpace: "nowrap", textTransform: "none", fontWeight: 700 }}
                >
                  {submitting ? "Đang xử lý..." : "Xác nhận mượn"}
                </LibIuhButton>
              </LibIuhStack>

              {error ? (
                <LibIuhAlert severity="error">
                  <LibIuhAlertTitle>Không thể mượn sách</LibIuhAlertTitle>
                  {error}
                </LibIuhAlert>
              ) : null}

              {lastBorrow ? (
                <LibIuhAlert severity="success">
                  <LibIuhAlertTitle>Mượn sách thành công</LibIuhAlertTitle>
                  <LibIuhBox>
                    <strong>{lastBorrow.book?.title || "Sách đã mượn"}</strong> — Mã bản sao:{" "}
                    <code>{lastBorrow.record?.copy?.barcode || lastBorrow.record?.copy_id || "—"}</code>
                    <br />
                    {lastBorrow.message}
                  </LibIuhBox>
                </LibIuhAlert>
              ) : null}
            </LibIuhStack>
          </LibIuhPaper>

          {studentCode ? <BookRecommendations studentCode={studentCode} /> : null}
        </LibIuhStack>
      </LibIuhPageBody>
    </LibIuhStack>
  );
}
