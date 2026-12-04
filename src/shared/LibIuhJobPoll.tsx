"use client";


import { LibIuhAlert, LibIuhCircularProgress, LibIuhLinearProgress, LibIuhPaper, LibIuhTypography, LibIuhSemiboldText, LibIuhCenteredStack, LibIuhFlexibleBox, LibIuhBoldText } from "@/shared/primitives";
import { useEffect, useRef } from "react";

import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";

const paperOutlinedPSx = { p: 2.5 } as const;
const typographyBody2FontFamilyWordBreakSx = { fontFamily: "monospace", wordBreak: "break-all" } as const;
const linearProgressMtBorderRadiusSx = { mt: 1.5, borderRadius: 99 } as const;

interface JobPollProps {
  jobId: string;
  onComplete?: (result: any) => void;
  onError?: (error: string) => void;
}

function resultSummary(result: any) {
  if (!result) return "";
  if (result.verified !== undefined) {
    return `Xác minh: ${result.verified ? "đạt" : "không đạt"}${result.score != null ? `, điểm ${(Number(result.score) * 100).toFixed(1)}%` : ""}`;
  }
  if (result.matches) return `Tìm thấy ${result.matches.length} kết quả`;
  if (result.is_live !== undefined) {
    return `Khuôn mặt thật: ${result.is_live ? "Có" : "Không"}${result.liveness_score != null ? `, điểm ${(Number(result.liveness_score) * 100).toFixed(1)}%` : ""}`;
  }
  return "Tác vụ đã hoàn tất.";
}

export default function LibIuhJobPoll({ jobId, onComplete, onError }: JobPollProps) {
  const { state, start } = useTaskSSE();

  // Callback thường được truyền dạng arrow inline → ref giữ bản mới nhất để
  // effect báo kết quả không chạy lại chỉ vì parent render lại.
  const onCompleteRef = useRef(onComplete);
  const onErrorRef = useRef(onError);
  onCompleteRef.current = onComplete;
  onErrorRef.current = onError;

  // Mỗi trạng thái kết thúc chỉ báo một lần cho mỗi job (SSE có thể phát lại).
  const reportedRef = useRef<string | null>(null);

  useEffect(() => {
    start(jobId);
  }, [jobId, start]);

  useEffect(() => {
    const isTerminal =
      state.status === "SUCCESS" ||
      state.status === "FAILURE" ||
      state.status === "ERROR" ||
      state.status === "TIMEOUT";
    if (!isTerminal) return;

    const signature = `${jobId}:${state.status}`;
    if (reportedRef.current === signature) return;
    reportedRef.current = signature;

    if (state.status === "SUCCESS") {
      onCompleteRef.current?.(state.result);
    } else {
      onErrorRef.current?.(state.error || "Tác vụ thất bại.");
    }
  }, [jobId, state.status, state.result, state.error]);

  if (state.status === "FAILURE" || state.status === "ERROR" || state.status === "TIMEOUT") {
    return (
      <LibIuhAlert icon={<ErrorOutlineOutlinedIcon />} severity="error">
        <LibIuhSemiboldText>Lỗi</LibIuhSemiboldText>
        <LibIuhTypography variant="body2">{state.error}</LibIuhTypography>
      </LibIuhAlert>
    );
  }

  if (state.status === "SUCCESS") {
    return (
      <LibIuhAlert icon={<CheckCircleOutlineOutlinedIcon />} severity="success">
        <LibIuhSemiboldText>Thành công</LibIuhSemiboldText>
        {state.result && <LibIuhTypography variant="body2">{resultSummary(state.result)}</LibIuhTypography>}
      </LibIuhAlert>
    );
  }

  return (
    <LibIuhPaper variant="outlined" sx={paperOutlinedPSx}>
      <LibIuhCenteredStack direction="row" spacing={2}>
        <LibIuhCircularProgress size={28} />
        <LibIuhFlexibleBox>
          <LibIuhBoldText>Đang xử lý...</LibIuhBoldText>
          <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2FontFamilyWordBreakSx}>
            Job ID: {jobId}
          </LibIuhTypography>
          <LibIuhLinearProgress sx={linearProgressMtBorderRadiusSx} />
        </LibIuhFlexibleBox>
      </LibIuhCenteredStack>
    </LibIuhPaper>
  );
}
