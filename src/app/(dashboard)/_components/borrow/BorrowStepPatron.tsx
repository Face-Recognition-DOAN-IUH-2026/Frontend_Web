"use client";


import type { BorrowStepPatronProps } from "@/interface/Iborrow";
export type { BorrowStepPatronProps } from "@/interface/Iborrow";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCircularProgress, LibIuhDivider, LibIuhGrid, LibIuhLinearProgress, LibIuhStack, LibIuhTextField, LibIuhTypography, LibIuhFlexibleBox, LibIuhBoldText, LibIuhSemiboldText, LibIuhSemiboldChip, LibIuhBoldChip, LibIuhBlockText } from "@/shared/primitives";
import React from "react";
import { useTheme } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BadgeIcon from "@mui/icons-material/BadgeOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import FaceIcon from "@mui/icons-material/FaceOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";
import WarningIcon from "@mui/icons-material/WarningAmberOutlined";

import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhAvatarUser from "@/shared/LibIuhAvatarUser";
import { fadeInUp } from "@/lib/animations";
import { staggerSx } from "@/lib/useStaggeredAnimation";
import { styled } from "@mui/material/styles";

const gridFlexMinHeightSx = { flex: 1, minHeight: 0 } as const;
const gridDisplayFlexDirectionSx = { display: "flex", flexDirection: "column", gap: 2, overflowY: "auto", minHeight: 0 } as const;
const badgeIconFontSizeSx = { fontSize: 18 } as const;
const textFieldAppearanceSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "4px",
    bgcolor: "background.paper",
    "&:hover": { "& fieldset": { borderColor: "primary.main" } },
  },
} as const;
const buttonContainedBorderRadiusFontWeightSx = {
  borderRadius: "4px",
  fontWeight: 700,
  textTransform: "none",
  py: 1.2,
} as const;
const boxLayoutSx = { display: "flex", alignItems: "center", gap: 2 } as const;
const typographyCaptionFontFamilySx = { fontFamily: "'JetBrains Mono', monospace" } as const;
const boxLayoutSx2 = { display: "flex", justifyContent: "space-between", alignItems: "center" } as const;
const linearProgressDeterminateBorderRadiusHeightSx = { borderRadius: "2px", height: 6, bgcolor: "action.hover" } as const;
const alertPyBorderRadiusSx = { py: 0.5, borderRadius: "4px" } as const;
const warningIconMrSx = { mr: 0.5 } as const;
const buttonOutlinedTextTransformFontWeightSx = { textTransform: "none", fontWeight: 600, borderRadius: "4px" } as const;
const LibIuhButtonOutlinedTextTransformFontWeight = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedTextTransformFontWeightSx)) as typeof LibIuhButton;
const buttonContainedBorderRadiusFontWeightSx2 = {
  borderRadius: "4px",
  fontWeight: 700,
  textTransform: "none",
  py: 1.4,
} as const;
const stackAlignItemsColorSx = { alignItems: "center", color: "text.secondary", minHeight: 200, justifyContent: "center" } as const;
const badgeIconFontSizeOpacitySx = { fontSize: 56, opacity: 0.2 } as const;
const typographyBody1FontWeightTextAlignSx = { fontWeight: 700, textAlign: "center" } as const;
const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center", py: 3 } as const;
const avatarBgcolorWidthSx = { bgcolor: "success.main", width: 64, height: 64 } as const;
const checkCircleIconFontSizeSx = { fontSize: 36 } as const;
const typographyBody2MtSx = { mt: 0.5 } as const;
const boxWidthMaxWidthSx = {
  width: "100%",
  maxWidth: 460,
  p: 2,
  borderRadius: "4px",
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
  textAlign: "left",
} as const;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const typographyBody2DisplayMtSx = { display: "block", mt: 0.5 } as const;
const buttonContainedBorderRadiusFontWeightSx3 = { borderRadius: "4px", fontWeight: 700, textTransform: "none", py: 1.4, minWidth: 280 } as const;
const boxLayoutSx3 = {
  bgcolor: "background.paper",
  border: "1px solid",
  borderColor: "divider",
  borderRadius: "4px",
  overflow: "hidden",
  position: "relative",
  minHeight: 400,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "center", height: "100%", color: "grey.300", p: 3 } as const;
const videocamIconFontSizeColorSx = { fontSize: 48, color: "error.main" } as const;
const typographyTextAlignColorSx = { textAlign: "center", color: "text.primary" } as const;
const stackAlignItemsJustifyContentSx2 = { alignItems: "center", justifyContent: "center", p: 4, textAlign: "center" } as const;
const videocamIconFontSizeColorSx2 = { fontSize: 36, color: "text.secondary" } as const;
const typographyBody2MtMaxWidthSx = { mt: 0.5, maxWidth: 340 } as const;
const buttonContainedBorderRadiusTextTransformSx = {
  borderRadius: "4px",
  textTransform: "none",
  fontWeight: 700,
  px: 3,
} as const;
const videoWidthHeightStyle = { width: "100%", height: "100%", objectFit: "contain", display: "block", transform: "scaleX(-1)" } as const;
const stackPositionInsetSx = { position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,.65)", color: "common.white", alignItems: "center", justifyContent: "center" } as const;
const stackPositionBottomSx = { position: "absolute", bottom: 12, left: 12, right: 12, justifyContent: "center" } as const;

export function BorrowStepPatron({
  faceOnly = false,
  patronCode,
  setPatronCode,
  patronId,
  patronName,
  activeCount,
  overdueCount,
  borrowConfig,
  remaining,
  canBorrow,
  faceVerifyDisabled,
  handleLookupAndOpenCamera,
  startWebcam,
  stopWebcam,
  handleFaceVerify,
  setOverdueGuideOpen,
  setCurrentStep,
  videoRef,
  cameraStarted,
  cameraLoading,
  cameraReady,
  cameraError,
  faceScanning,
}: BorrowStepPatronProps) {
  const theme = useTheme();

  return (
    <LibIuhGrid container spacing={2} sx={gridFlexMinHeightSx}>
      {/* Left Column: Patron Info */}
      <LibIuhGrid size={{ xs: 12, md: 5, lg: 4 }} sx={gridDisplayFlexDirectionSx}>
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhDashboardCard
            title="Xác minh độc giả"
            actions={
              <LibIuhAvatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }}>
                <BadgeIcon sx={badgeIconFontSizeSx} />
              </LibIuhAvatar>
            }
          >
            <LibIuhStack spacing={2}>
              {faceOnly ? (
                <>
                  <LibIuhAlert severity="info" sx={alertPyBorderRadiusSx}>
                    Chế độ trạm tự mượn chỉ xác minh bằng <strong>quét khuôn mặt</strong>. Vui lòng bật camera và nhìn thẳng vào màn hình.
                  </LibIuhAlert>
                  <LibIuhButton
                    variant="contained"
                    fullWidth
                    onClick={startWebcam}
                    disabled={!!patronId || cameraLoading}
                    startIcon={<FaceIcon />}
                    sx={buttonContainedBorderRadiusFontWeightSx}
                  >
                    {cameraStarted ? "Camera đang sẵn sàng" : "Bật camera quét khuôn mặt"}
                  </LibIuhButton>
                </>
              ) : (
                <>
                  <LibIuhTextField
                    value={patronCode}
                    onChange={(e) => setPatronCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleLookupAndOpenCamera();
                    }}
                    label="Mã số sinh viên (MSSV)"
                    placeholder="Nhập mã số sinh viên (MSSV)..."
                    size="small"
                    fullWidth
                    disabled={!!patronId}
                    sx={textFieldAppearanceSx}
                  />
                  <LibIuhButton
                    variant="contained"
                    fullWidth
                    onClick={handleLookupAndOpenCamera}
                    disabled={faceVerifyDisabled}
                    startIcon={<FaceIcon />}
                    sx={buttonContainedBorderRadiusFontWeightSx}
                  >
                    Kiểm tra & Bật camera
                  </LibIuhButton>
                </>
              )}
            </LibIuhStack>
          </LibIuhDashboardCard>
        </LibIuhBox>

        {patronId ? (
          <LibIuhBox sx={{ ...staggerSx(2), animation: `${fadeInUp} 0.4s ease-out` }}>
            <LibIuhDashboardCard noPadding>
              <LibIuhBox
                sx={{
                  px: 2.5,
                  pt: 2,
                  pb: 2.5,
                  borderLeft: 4,
                  borderLeftColor: overdueCount > 0 ? "error.main" : "success.main",
                }}
              >
                <LibIuhStack spacing={2}>
                  <LibIuhBox sx={boxLayoutSx}>
                    <LibIuhAvatarUser name={patronName || patronId} role="patron" size={48} />
                    <LibIuhFlexibleBox>
                      <LibIuhBoldText variant="subtitle1" noWrap>
                        {patronName || patronId}
                      </LibIuhBoldText>
                      <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontFamilySx}>
                        MSSV: {patronCode}
                      </LibIuhTypography>
                    </LibIuhFlexibleBox>
                    <LibIuhSemiboldChip size="small" color="success" label="Đã xác minh" icon={<CheckCircleIcon />} />
                  </LibIuhBox>
                  <LibIuhDivider />
                  <LibIuhStack spacing={1}>
                    <LibIuhBox sx={boxLayoutSx2}>
                      <LibIuhSemiboldText variant="body2" color="text.secondary">
                        Số sách đã mượn
                      </LibIuhSemiboldText>
                      <LibIuhBoldChip
                        size="small"
                        color={activeCount >= borrowConfig.max_borrow_books ? "error" : "primary"}
                        label={`${activeCount}/${borrowConfig.max_borrow_books}`}
                      />
                    </LibIuhBox>
                    <LibIuhLinearProgress
                      variant="determinate"
                      value={(activeCount / borrowConfig.max_borrow_books) * 100}
                      color={activeCount >= borrowConfig.max_borrow_books ? "error" : "primary"}
                      sx={linearProgressDeterminateBorderRadiusHeightSx}
                    />
                    {overdueCount > 0 ? (
                      <>
                        <LibIuhAlert severity="error" sx={alertPyBorderRadiusSx}>
                          <WarningIcon fontSize="small" sx={warningIconMrSx} />
                          Có {overdueCount} cuốn sách quá hạn
                        </LibIuhAlert>
                        <LibIuhButtonOutlinedTextTransformFontWeight
                          variant="outlined"
                          size="small"
                          onClick={() => setOverdueGuideOpen(true)}
                        >
                          Xem hướng dẫn xử lý
                        </LibIuhButtonOutlinedTextTransformFontWeight>
                        {!faceOnly && (
                          <LibIuhButtonOutlinedTextTransformFontWeight
                            variant="contained"
                            size="small"
                            component="a"
                            href="/return"
                          >
                            Đi đến trang trả sách
                          </LibIuhButtonOutlinedTextTransformFontWeight>
                        )}
                      </>
                    ) : null}
                    <LibIuhSemiboldText variant="body2" color={remaining > 0 ? "text.secondary" : "error"}>
                      {remaining > 0 ? `Được phép mượn thêm ${remaining} cuốn` : "Đã đạt giới hạn số lượng mượn"}
                    </LibIuhSemiboldText>
                  </LibIuhStack>
                  <LibIuhDivider />
                  <LibIuhButton
                    variant="contained"
                    fullWidth
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    disabled={!canBorrow}
                    onClick={() => setCurrentStep(1)}
                    sx={buttonContainedBorderRadiusFontWeightSx2}
                  >
                    {canBorrow ? "Tiếp tục: Quét mã vạch sách" : overdueCount > 0 ? "Cần trả sách quá hạn" : "Đã đạt giới hạn mượn"}
                  </LibIuhButton>
                </LibIuhStack>
              </LibIuhBox>
            </LibIuhDashboardCard>
          </LibIuhBox>
        ) : (
          <LibIuhBox sx={staggerSx(2)}>
            <LibIuhDashboardCard>
              <LibIuhStack spacing={1.5} sx={stackAlignItemsColorSx}>
                <BadgeIcon sx={badgeIconFontSizeOpacitySx} />
                <LibIuhTypography variant="body1" sx={typographyBody1FontWeightTextAlignSx}>
                  Nhập MSSV hoặc quét khuôn mặt<br />để xác minh độc giả
                </LibIuhTypography>
              </LibIuhStack>
            </LibIuhDashboardCard>
          </LibIuhBox>
        )}
      </LibIuhGrid>

      {/* Right Column: Face Camera Feed (before verification) / Ready summary (after) */}
      <LibIuhGrid size={{ xs: 12, md: 7, lg: 8 }} sx={gridDisplayFlexDirectionSx}>
        {patronId ? (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhDashboardCard
            title="Sẵn sàng quét sách"
            actions={<CheckCircleIcon color="success" />}
          >
            <LibIuhStack spacing={2} sx={stackAlignItemsTextAlignSx}>
              <LibIuhAvatar sx={avatarBgcolorWidthSx}>
                <CheckCircleIcon sx={checkCircleIconFontSizeSx} />
              </LibIuhAvatar>
              <LibIuhBox>
                <LibIuhBoldText variant="h6">
                  Đã xác minh khuôn mặt
                </LibIuhBoldText>
                <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
                  {patronName} • Đang mượn {activeCount}/{borrowConfig.max_borrow_books} • Được mượn thêm {remaining} cuốn
                </LibIuhTypography>
              </LibIuhBox>
              <LibIuhBox
                sx={boxWidthMaxWidthSx}
              >
                <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                  Quy định mượn trả
                </LibIuhTypography>
                <LibIuhBlockText variant="body2" color="text.secondary">
                  • Thời hạn mượn: <strong>{borrowConfig.max_borrow_days ?? 14} ngày</strong>.
                </LibIuhBlockText>
                {borrowConfig.fine?.fine_brackets && borrowConfig.fine.fine_brackets.length > 0 ? (
                  <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2DisplayMtSx}>
                    • Phí phạt quá hạn theo bậc:{" "}
                    <strong>
                      {borrowConfig.fine.fine_brackets
                        .map((b) => `${b.to === null || b.to === undefined ? `${b.from}+` : `${b.from}–${b.to}`} ngày: ${Number(b.amount).toLocaleString("vi-VN")}đ`)
                        .join(" • ")}
                    </strong>
                    .
                  </LibIuhTypography>
                ) : (
                  <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2DisplayMtSx}>
                    • Phí phạt quá hạn: <strong>{Number(borrowConfig.fine?.fine_per_day ?? 5000).toLocaleString("vi-VN")} đ/ngày/cuốn</strong>.
                  </LibIuhTypography>
                )}
                <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2DisplayMtSx}>
                  • Bảo quản sách nguyên vẹn khi hoàn trả.
                </LibIuhTypography>
              </LibIuhBox>
              <LibIuhButton
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                disabled={!canBorrow}
                onClick={() => setCurrentStep(1)}
                sx={buttonContainedBorderRadiusFontWeightSx3}
              >
                {canBorrow ? "Tiếp tục: Quét mã vạch sách" : overdueCount > 0 ? "Cần trả sách quá hạn" : "Đã đạt giới hạn mượn"}
              </LibIuhButton>
            </LibIuhStack>
          </LibIuhDashboardCard>
        </LibIuhBox>
        ) : (
        <LibIuhBox sx={staggerSx(1)}>
          <LibIuhDashboardCard title="Camera nhận diện khuôn mặt" actions={<VideocamIcon color="primary" />} noPadding>
            <LibIuhBox
              sx={boxLayoutSx3}
            >
              {cameraError ? (
                <LibIuhStack spacing={1.5} sx={stackAlignItemsJustifyContentSx}>
                  <VideocamIcon sx={videocamIconFontSizeColorSx} />
                  <LibIuhTypography sx={typographyTextAlignColorSx}>{cameraError}</LibIuhTypography>
                  <LibIuhButton size="small" variant="outlined" color="primary" onClick={startWebcam}>
                    Thử lại
                  </LibIuhButton>
                </LibIuhStack>
              ) : !cameraStarted ? (
                <LibIuhStack spacing={2} sx={stackAlignItemsJustifyContentSx2}>
                  <LibIuhBox
                    sx={{
                      width: 68,
                      height: 68,
                      borderRadius: "50%",
                      bgcolor: (t) => (t.palette.mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)"),
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <VideocamIcon sx={videocamIconFontSizeColorSx2} />
                  </LibIuhBox>
                  <LibIuhBox>
                    <LibIuhBoldText variant="subtitle1">
                      Camera xác minh đang ở chế độ chờ
                    </LibIuhBoldText>
                    <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtMaxWidthSx}>
                      Bấm Mở camera để quét khuôn mặt trực tiếp hoặc nhập MSSV để tra cứu
                    </LibIuhTypography>
                  </LibIuhBox>
                  <LibIuhButton
                    variant="contained"
                    size="medium"
                    startIcon={<VideocamIcon />}
                    onClick={startWebcam}
                    sx={buttonContainedBorderRadiusTextTransformSx}
                  >
                    Mở camera
                  </LibIuhButton>
                </LibIuhStack>
              ) : (
                <>
                  <video
                    ref={videoRef as any}
                    autoPlay
                    playsInline
                    muted
                    style={videoWidthHeightStyle}
                  />
                  {cameraLoading && !cameraReady ? (
                    <LibIuhStack sx={stackPositionInsetSx} spacing={1.5}>
                      <LibIuhCircularProgress size={32} color="inherit" />
                      <LibIuhSemiboldText variant="body2">Đang kết nối camera...</LibIuhSemiboldText>
                    </LibIuhStack>
                  ) : null}
                  {faceScanning && cameraReady ? (
                    <LibIuhStack sx={stackPositionInsetSx} spacing={1.5}>
                      <LibIuhCircularProgress size={32} color="inherit" />
                      <LibIuhSemiboldText variant="body2">Đang xác minh khuôn mặt...</LibIuhSemiboldText>
                    </LibIuhStack>
                  ) : null}
                  <LibIuhStack direction="row" spacing={1} sx={stackPositionBottomSx}>
                    <LibIuhButton
                      variant="contained"
                      size="large"
                      startIcon={<FaceIcon />}
                      onClick={handleFaceVerify}
                      disabled={!cameraReady || faceScanning}
                      sx={{ display: cameraReady ? undefined : "none", minWidth: 200, borderRadius: "4px", fontWeight: 700, textTransform: "none" }}
                    >
                      {faceScanning ? "Đang nhận diện..." : patronCode.trim() ? "Xác minh khuôn mặt" : "Quét khuôn mặt"}
                    </LibIuhButton>
                    <LibIuhButton
                      variant="outlined"
                      size="large"
                      onClick={stopWebcam}
                      disabled={faceScanning}
                      sx={{
                        display: cameraReady ? undefined : "none",
                        borderRadius: "4px",
                        fontWeight: 700,
                        textTransform: "none",
                        color: "common.white",
                        borderColor: "rgba(255,255,255,0.5)",
                        "&:hover": { borderColor: "common.white", bgcolor: "rgba(255,255,255,0.08)" },
                      }}
                    >
                      Tắt camera
                    </LibIuhButton>
                  </LibIuhStack>
                </>
              )}
            </LibIuhBox>
          </LibIuhDashboardCard>
        </LibIuhBox>
        )}
      </LibIuhGrid>
    </LibIuhGrid>
  );
}
