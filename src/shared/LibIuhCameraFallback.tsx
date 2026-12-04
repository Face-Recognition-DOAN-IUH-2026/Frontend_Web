"use client";


import { LibIuhBox, LibIuhButton, LibIuhStack, LibIuhTextField, LibIuhTypography } from "@/shared/primitives";
import { useEffect, useRef } from "react";

import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";

const stackAlignItemsTextAlignSx = { alignItems: "center", textAlign: "center", py: 2 } as const;
const boxWidthAspectRatioSx = {
  width: "100%",
  aspectRatio: "16 / 9",
  borderRadius: 1,
  overflow: "hidden",
  position: "relative",
  bgcolor: "black",
} as const;
const boxWidthHeightSx = {
  width: "100%",
  height: "100%",
  objectFit: "contain",
  filter: "blur(24px)",
  opacity: 0.6,
} as const;
const boxLayoutSx = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  gap: 1,
} as const;
const boxLayoutSx2 = {
  width: "100%",
  aspectRatio: "16 / 9",
  borderRadius: 1,
  bgcolor: "action.hover",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const stackAlignItemsColorSx = { alignItems: "center", color: "text.secondary", px: 2 } as const;
const boxWidthSx = { width: "100%" } as const;
const inputDisplayStyle = { display: "none" } as const;

interface CameraFallbackProps {
  lastFrameUrl?: string | null;
  onRetry: () => void;
  onManualSubmit?: (value: string) => void;
  manualLabel?: string;
  manualPlaceholder?: string;
  showManualInput?: boolean;
  showFileUpload?: boolean;
  onFileUpload?: (file: File) => void;
}

export default function LibIuhCameraFallback({
  lastFrameUrl,
  onRetry,
  onManualSubmit,
  manualLabel = "Nhập thông tin thủ công",
  manualPlaceholder = "Nhập tại đây...",
  showManualInput = false,
  showFileUpload = false,
  onFileUpload,
}: CameraFallbackProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showManualInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showManualInput]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onFileUpload) {
      onFileUpload(file);
    }
  };

  return (
    <LibIuhStack spacing={2} sx={stackAlignItemsTextAlignSx}>
      {lastFrameUrl ? (
        <LibIuhBox
          sx={boxWidthAspectRatioSx}
        >
          <LibIuhBox
            component="img"
            src={lastFrameUrl}
            alt=""
            sx={boxWidthHeightSx}
          />
          <LibIuhBox
            sx={boxLayoutSx}
          >
            <LibIuhTypography variant="body2" color="grey.400">
              Camera đã ngắt kết nối
            </LibIuhTypography>
          </LibIuhBox>
        </LibIuhBox>
      ) : (
        <LibIuhBox
          sx={boxLayoutSx2}
        >
          <LibIuhStack spacing={1} sx={stackAlignItemsColorSx}>
            <LibIuhTypography variant="body2">Không thể khởi động camera</LibIuhTypography>
          </LibIuhStack>
        </LibIuhBox>
      )}

      {showManualInput && (
        <LibIuhBox
          component="form"
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.target as HTMLFormElement;
            const input = form.elements.namedItem("manual-input") as HTMLInputElement;
            if (input?.value && onManualSubmit) {
              onManualSubmit(input.value);
            }
          }}
          sx={boxWidthSx}
        >
          <LibIuhTextField
            inputRef={inputRef}
            name="manual-input"
            label={manualLabel}
            placeholder={manualPlaceholder}
            variant="outlined"
            size="small"
            fullWidth
            autoComplete="off"
          />
        </LibIuhBox>
      )}

      {showFileUpload && (
        <LibIuhButton
          variant="outlined"
          startIcon={<CloudUploadOutlinedIcon />}
          onClick={() => fileInputRef.current?.click()}
          fullWidth
        >
          Tải ảnh lên
        </LibIuhButton>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={inputDisplayStyle}
        onChange={handleFileChange}
        data-testid="file-input"
      />

      <LibIuhButton
        variant="contained"
        startIcon={<RefreshOutlinedIcon />}
        onClick={onRetry}
        fullWidth
      >
        Thử lại camera
      </LibIuhButton>
    </LibIuhStack>
  );
}
