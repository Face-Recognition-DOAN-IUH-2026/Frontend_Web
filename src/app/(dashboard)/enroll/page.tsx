"use client";
import type { PatronPublic } from "@/interface/Ipatrons";
import LibIuhPageBody from "@/shared/LibIuhPageBody";


import { LibIuhBox, LibIuhAlert, LibIuhAutocomplete, LibIuhAvatar, LibIuhButton, LibIuhChip, LibIuhCircularProgress, LibIuhDivider, LibIuhPaper, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhCenteredStack, LibIuhBoldText, LibIuhFlexibleBox, LibIuhSemiboldText, LibIuhSpacedStack, LibIuhSemiboldChip } from "@/shared/primitives";
import { useEffect, useState, useCallback, useRef } from "react";

import FaceOutlinedIcon from "@mui/icons-material/FaceOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import FaceRetouchingNaturalOutlinedIcon from "@mui/icons-material/FaceRetouchingNaturalOutlined";
import ClearIcon from "@mui/icons-material/Clear";
import api, { getErrorMessage } from "@/lib/api-client";
import { buildAngleErrorMessage, extractFailedAngles, mapEnrollError } from "@/lib/face-enroll-errors";
import { useTaskSSE } from "@/lib/hooks/useTaskSSE";
import LibIuhMultiAngleCapture, { type CaptureAngle } from "@/shared/LibIuhMultiAngleCapture";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhLoadingOverlay from "@/shared/LibIuhLoadingOverlay";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { useToast } from "@/lib/toast-context";

const stackMaxWidthMxSx = { maxWidth: 960, mx: "auto" } as const;
const stackAlignItemsWidthSx = { alignItems: "center", width: "100%", py: 0.5 } as const;
const avatarWidthHeightSx = { width: 34, height: 34, bgcolor: "primary.light", fontSize: 14 } as const;
const faceRetouchingNaturalOutlinedIconFontSizeSx = { fontSize: "14px !important" } as const;
const paperOutlinedPBgcolorSx = {
  p: 2,
  bgcolor: "action.hover",
  borderColor: "primary.main",
  borderRadius: 2,
} as const;
const avatarWidthHeightSx2 = { width: 48, height: 48, bgcolor: "primary.main", fontSize: 18, fontWeight: 700 } as const;
const alertPySx = { py: 0.5 } as const;
const checkCircleOutlineOutlinedIconFontSizeSx = { fontSize: 44 } as const;
const typographyH5FontWeightSx = { fontWeight: 850 } as const;
const buttonContainedAlignSelfSx = { alignSelf: "flex-start" } as const;
const alertMtSx = { mt: 2 } as const;

export default function EnrollPage() {
  const { toast } = useToast();
  const [consent, setConsent] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [jobId, setJobId] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const { state: sseState, start: startSSE, reset: resetSSE } = useTaskSSE();

  // Patron selection for counter enrollment
  const [selectedPatron, setSelectedPatron] = useState<PatronPublic | null>(null);
  const [patronSearchInput, setPatronSearchInput] = useState("");
  const [patronOptions, setPatronOptions] = useState<PatronPublic[]>([]);
  const [searchingPatrons, setSearchingPatrons] = useState(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounced patron search
  const handleSearchPatrons = useCallback((keyword: string) => {
    setPatronSearchInput(keyword);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    if (!keyword.trim()) {
      setPatronOptions([]);
      setSearchingPatrons(false);
      return;
    }
    setSearchingPatrons(true);
    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await api.searchPatrons(keyword.trim(), undefined, 0, 15);
        setPatronOptions(res.items || []);
      } catch {
        setPatronOptions([]);
      } finally {
        setSearchingPatrons(false);
      }
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
      resetSSE();
    };
  }, [resetSSE]);

  useEffect(() => {
    if (sseState.status === "SUCCESS") {
      const inner = sseState.result as Record<string, any> | null;
      if (inner?.status === "error") {
        const failed = extractFailedAngles(inner);
        const msg =
          failed.length > 0
            ? buildAngleErrorMessage(failed, "Đăng ký thất bại.")
            : mapEnrollError(typeof inner.error === "string" ? inner.error : null, "Đăng ký thất bại.");
        setError(msg);
        toast.error(msg);
      } else {
        const targetName = selectedPatron ? `${selectedPatron.full_name} (${selectedPatron.student_code})` : "Tài khoản hiện tại";
        toast.success(`Đăng ký khuôn mặt thành công cho ${targetName}!`);
        if (selectedPatron) {
          setSelectedPatron({ ...selectedPatron, has_face: true });
        }
      }
      setResult(inner || { status: "success" });
      setIsLoading(false);
      resetSSE();
    } else if (sseState.status === "FAILURE" || sseState.status === "ERROR" || sseState.status === "TIMEOUT") {
      const msg = sseState.error || "Không thể lấy trạng thái tác vụ.";
      const res = (sseState.result as Record<string, any> | null) || {
        status: "error",
        error: msg,
      };
      setError(msg);
      toast.error(msg);
      setResult(res);
      setIsLoading(false);
      resetSSE();
    }
  }, [sseState.status, sseState.result, sseState.error, toast, selectedPatron, resetSSE]);

  const handleFilesReady = async (files: Record<CaptureAngle, File>) => {
    setError("");
    setIsLoading(true);
    setJobId(null);
    setResult(null);
    try {
      if (selectedPatron) {
        // Enrolling face for the selected patron at library counter
        const data = await api.enrollPatronFaceBatch(
          selectedPatron.id,
          {
            frontal: files.frontal,
            right: files.right,
            left: files.left,
            down: files.down,
          },
          consent
        );
        setJobId(data.job_id);
        startSSE(data.job_id);
      } else {
        // Enrolling face for the currently authenticated user
        const data = await api.enrollBatch(files, consent);
        setJobId(data.job_id);
        startSSE(data.job_id);
      }
    } catch (err: any) {
      const msg = getErrorMessage(err) || "Đăng ký nhiều góc thất bại.";
      setError(msg);
      toast.error(msg);
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setJobId(null);
    setResult(null);
    setError("");
    setIsLoading(false);
    resetSSE();
  };

  const failedCount = result?.results?.filter((item: any) => item.status !== "success").length || 0;
  const success = result && result.status !== "error";

  return (
    <LibIuhStack spacing={3} sx={stackMaxWidthMxSx}>
      <LibIuhBox sx={staggerSx(0)}>
        <LibIuhPageHeader
          title="Đăng ký khuôn mặt"
          subtitle="Chụp 4 góc khuôn mặt (nhìn thẳng, quay phải, quay trái, cúi nhẹ) để nhận diện tại Cổng Kiosk và Quầy mượn trả."
          icon={FaceOutlinedIcon}
        />
      </LibIuhBox>
<LibIuhPageBody>

      {/* Patron Selector for Counter Staff */}
      <LibIuhBox sx={staggerSx(1)}>
        <LibIuhDashboardCard>
          <LibIuhStack spacing={2}>
            <LibIuhCenteredStack direction="row" spacing={1.5}>
              <PersonSearchOutlinedIcon color="primary" />
              <LibIuhBoldText variant="subtitle1">
                Đối tượng đăng ký tại quầy
              </LibIuhBoldText>
            </LibIuhCenteredStack>

            <LibIuhAutocomplete
              options={patronOptions}
              getOptionLabel={(option) => `${option.full_name} (${option.student_code || "Không có MSSV"})`}
              value={selectedPatron}
              onChange={(_, newValue) => {
                setSelectedPatron(newValue);
                handleReset();
              }}
              inputValue={patronSearchInput}
              onInputChange={(_, newInputValue) => handleSearchPatrons(newInputValue)}
              loading={searchingPatrons}
              noOptionsText={patronSearchInput ? "Không tìm thấy độc giả phù hợp" : "Gõ tên hoặc MSSV để tìm kiếm..."}
              renderOption={(props, option) => {
                const { key, ...otherProps } = props;
                return (
                  <li key={option.id} {...otherProps}>
                    <LibIuhStack direction="row" spacing={1.5} sx={stackAlignItemsWidthSx}>
                      <LibIuhAvatar sx={avatarWidthHeightSx}>
                        {option.full_name?.charAt(0) || "P"}
                      </LibIuhAvatar>
                      <LibIuhFlexibleBox>
                        <LibIuhSemiboldText variant="body2">
                          {option.full_name}
                        </LibIuhSemiboldText>
                        <LibIuhTypography variant="caption" color="text.secondary">
                          MSSV: {option.student_code} · {option.class_name || "Lớp: N/A"}
                        </LibIuhTypography>
                      </LibIuhFlexibleBox>
                      <LibIuhChip
                        size="small"
                        icon={<FaceRetouchingNaturalOutlinedIcon sx={faceRetouchingNaturalOutlinedIconFontSizeSx} />}
                        label={option.has_face ? "Đã có mặt" : "Chưa có"}
                        color={option.has_face ? "success" : "default"}
                        variant={option.has_face ? "filled" : "outlined"}
                      />
                    </LibIuhStack>
                  </li>
                );
              }}
              renderInput={(params) => (
                <LibIuhTextField
                  {...params}
                  placeholder="Nhập tên hoặc MSSV của sinh viên / bạn đọc cần đăng ký khuôn mặt..."
                  label="Tìm kiếm độc giả (Để trống nếu đăng ký cho tài khoản của bạn)"
                  slotProps={{
                    ...params.slotProps,
                    input: {
                      ...params.slotProps?.input,
                      endAdornment: (
                        <>
                          {searchingPatrons ? <LibIuhCircularProgress color="inherit" size={20} /> : null}
                          {params.slotProps?.input?.endAdornment}
                        </>
                      ),
                    },
                  }}
                />
              )}
            />

            {selectedPatron ? (
              <LibIuhPaper
                variant="outlined"
                sx={paperOutlinedPBgcolorSx}
              >
                <LibIuhSpacedStack direction="row" spacing={2}>
                  <LibIuhCenteredStack direction="row" spacing={2}>
                    <LibIuhAvatar sx={avatarWidthHeightSx2}>
                      {selectedPatron.full_name?.charAt(0) || "S"}
                    </LibIuhAvatar>
                    <LibIuhBox>
                      <LibIuhCenteredStack direction="row" spacing={1}>
                        <LibIuhBoldText variant="subtitle1">
                          {selectedPatron.full_name}
                        </LibIuhBoldText>
                        <LibIuhSemiboldChip
                          size="small"
                          color={selectedPatron.has_face ? "warning" : "success"}
                          label={selectedPatron.has_face ? "Cập nhật lại khuôn mặt" : "Đăng ký khuôn mặt mới"}
                        />
                      </LibIuhCenteredStack>
                      <LibIuhTypography variant="body2" color="text.secondary">
                        MSSV: <strong>{selectedPatron.student_code}</strong> · Lớp: {selectedPatron.class_name || "-"} · Email: {selectedPatron.email || "-"}
                      </LibIuhTypography>
                    </LibIuhBox>
                  </LibIuhCenteredStack>
                  <LibIuhButton
                    size="small"
                    color="inherit"
                    startIcon={<ClearIcon />}
                    onClick={() => {
                      setSelectedPatron(null);
                      setPatronSearchInput("");
                    }}
                  >
                    Bỏ chọn
                  </LibIuhButton>
                </LibIuhSpacedStack>
              </LibIuhPaper>
            ) : (
              <LibIuhAlert severity="info" sx={alertPySx}>
                Đang ở chế độ: <strong>Đăng ký cho chính tài khoản đang đăng nhập</strong>. Nếu muốn chụp mặt cho bạn đọc đứng trước quầy, hãy gõ tìm kiếm sinh viên ở trên.
              </LibIuhAlert>
            )}
          </LibIuhStack>
        </LibIuhDashboardCard>
      </LibIuhBox>

      {error ? (
        <LibIuhBox sx={staggerSx(2)}>
          <LibIuhAlert icon={<ErrorOutlineOutlinedIcon />} severity="error">{error}</LibIuhAlert>
        </LibIuhBox>
      ) : null}

      {result ? (
        <LibIuhBox sx={staggerSx(2)}>
          <LibIuhDashboardCard>
            <LibIuhStack spacing={2.5}>
              <LibIuhCenteredStack direction="row" spacing={1.5}>
                {success ? <CheckCircleOutlineOutlinedIcon color="success" sx={checkCircleOutlineOutlinedIconFontSizeSx} /> : <ErrorOutlineOutlinedIcon color="error" sx={checkCircleOutlineOutlinedIconFontSizeSx} />}
                <LibIuhBox>
                  <LibIuhTypography variant="h5" sx={typographyH5FontWeightSx}>
                    {success ? "Đăng ký khuôn mặt thành công!" : "Đăng ký thất bại một phần"}
                  </LibIuhTypography>
                  <LibIuhTypography color="text.secondary">
                    {success
                      ? `Hệ thống đã mã hóa và lưu trữ 4 vector đặc trưng của ${selectedPatron ? selectedPatron.full_name : "bạn đọc"}.`
                      : `${failedCount} góc ảnh chưa đạt yêu cầu. Toàn bộ đã được rollback an toàn.`}
                  </LibIuhTypography>
                </LibIuhBox>
              </LibIuhCenteredStack>

              {result.results ? (
                <>
                  <LibIuhDivider />
                  <LibIuhStack spacing={1}>
                    <LibIuhTypography variant="overline" color="text.secondary">Kết quả từng góc</LibIuhTypography>
                    {result.results.map((item: any, index: number) => {
                      const angleLabels: Record<string, string> = {
                        frontal: "Nhìn thẳng (Chính diện)",
                        right: "Nghiêng phải (~30°)",
                        left: "Nghiêng trái (~30°)",
                        down: "Cúi nhẹ cằm (~15°)",
                      };
                      return (
                        <LibIuhSpacedStack key={`${item.angle}-${index}`} direction="row">
                          <LibIuhSemiboldText>{angleLabels[item.angle] || item.angle}</LibIuhSemiboldText>
                          <LibIuhChip
                            size="small"
                            color={item.status === "success" ? "success" : "error"}
                            label={item.status === "success" ? "Đạt chuẩn" : `Lỗi: ${mapEnrollError(item.error, "Không hợp lệ")}`}
                          />
                        </LibIuhSpacedStack>
                      );
                    })}
                  </LibIuhStack>
                </>
              ) : null}

              <LibIuhButton variant="contained" startIcon={<RestartAltOutlinedIcon />} onClick={handleReset} sx={buttonContainedAlignSelfSx}>
                {success ? "Chụp tiếp bạn đọc khác" : "Thử chụp lại"}
              </LibIuhButton>
            </LibIuhStack>
          </LibIuhDashboardCard>
        </LibIuhBox>
      ) : (isLoading && jobId) ? (
        <LibIuhBox sx={staggerSx(2)}>
          <LibIuhDashboardCard>
            <LibIuhLoadingOverlay loading message={`Đang phân tích khuôn mặt trên AI Engine... (Mã tác vụ: ${jobId})`} />
          </LibIuhDashboardCard>
        </LibIuhBox>
      ) : (
        <LibIuhBox sx={staggerSx(2)}>
          <LibIuhDashboardCard>
            <LibIuhMultiAngleCapture consent={consent} setConsent={setConsent} onFilesReady={handleFilesReady} />
            {isLoading ? <LibIuhAlert severity="info" sx={alertMtSx}>Đang gửi dữ liệu đăng ký lên máy chủ AI...</LibIuhAlert> : null}
          </LibIuhDashboardCard>
        </LibIuhBox>
      )}
    </LibIuhPageBody>
</LibIuhStack>
  );
}
