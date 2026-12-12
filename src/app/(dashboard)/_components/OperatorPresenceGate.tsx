"use client";

import { useCallback, useEffect, useState } from "react";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import api, { getErrorMessage } from "@/lib/api-client";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import { LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhStack, LibIuhTypography } from "@/shared/primitives";

interface OperatorPresenceGateProps {
  children: React.ReactNode;
}

/**
 * Chặn sớm các trang Mượn/Trả sách ngay khi mount nếu Staff/Admin
 * chưa quét khuôn mặt vào cổng thư viện (`inside`), tránh làm hết các bước
 * rồi đến bước xác nhận cuối cùng mới nhận lỗi 403.
 */
export default function OperatorPresenceGate({ children }: OperatorPresenceGateProps) {
  const [checking, setChecking] = useState(true);
  const [inside, setInside] = useState(false);
  const [message, setMessage] = useState("");

  const checkPresence = useCallback(async () => {
    setChecking(true);
    try {
      const res = await api.getMyOperatorPresence();
      setInside(res.inside === true);
      setMessage(res.message || "Bạn phải có mặt trong thư viện (quét khuôn mặt tại cổng vào) mới có thể thực hiện mượn/trả sách.");
    } catch (err) {
      setInside(false);
      setMessage(getErrorMessage(err) || "Không thể xác minh trạng thái có mặt trong thư viện. Vui lòng thử lại.");
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void checkPresence();
  }, [checkPresence]);

  if (checking) {
    return (
      <LibIuhStack spacing={1.5} sx={{ alignItems: "center", justifyContent: "center", py: 10 }}>
        <LibIuhCircularProgress size={28} />
        <LibIuhTypography variant="body2" color="text.secondary">
          Đang kiểm tra trạng thái có mặt trong thư viện...
        </LibIuhTypography>
      </LibIuhStack>
    );
  }

  if (!inside) {
    return (
      <LibIuhBox sx={{ py: 6 }}>
        <LibIuhEmptyState
          icon={<MeetingRoomOutlinedIcon sx={{ fontSize: 56, color: "warning.main", opacity: 0.9 }} />}
          title="Chưa xác nhận có mặt trong thư viện"
          description={message}
          action={
            <LibIuhButton
              variant="contained"
              startIcon={<RefreshOutlinedIcon />}
              onClick={() => void checkPresence()}
            >
              Kiểm tra lại
            </LibIuhButton>
          }
        />
      </LibIuhBox>
    );
  }

  return <>{children}</>;
}
