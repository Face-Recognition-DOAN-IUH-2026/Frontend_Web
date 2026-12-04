"use client";


import { LibIuhBox, LibIuhTypography, LibIuhButton, LibIuhContainer, LibIuhPaper } from "@/shared/primitives";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import LockPersonIcon from "@mui/icons-material/LockPerson";

const containerLayoutSx = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" } as const;
const paperPTextAlignSx = {
  p: 4,
  textAlign: "center",
  borderRadius: 1,
  border: "1px solid",
  borderColor: "divider",
} as const;
const boxLayoutSx = {
  width: 64,
  height: 64,
  borderRadius: "50%",
  bgcolor: "primary.lighter",
  color: "primary.main",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mx: "auto",
  mb: 2,
} as const;
const lockPersonIconFontSizeSx = { fontSize: 36 } as const;
const typographyH5FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const typographyBody2MbSx = { mb: 3 } as const;
const buttonContainedTextTransformBorderRadiusSx = { textTransform: "none", borderRadius: 2 } as const;

export default function RegisterDecommissionedPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <LibIuhContainer maxWidth="sm" sx={containerLayoutSx}>
      <LibIuhPaper
        elevation={3}
        sx={paperPTextAlignSx}
      >
        <LibIuhBox
          sx={boxLayoutSx}
        >
          <LockPersonIcon sx={lockPersonIconFontSizeSx} />
        </LibIuhBox>
        <LibIuhTypography variant="h5" sx={typographyH5FontWeightMbSx}>
          Cổng tự đăng ký đã ngừng hoạt động
        </LibIuhTypography>
        <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MbSx}>
          Tài khoản độc giả Thư viện IUH hiện được khởi tạo tập trung theo danh sách sinh viên hoặc trực tiếp tại quầy thư viện. Vui lòng liên hệ thủ thư nếu bạn chưa được cấp tài khoản.
        </LibIuhTypography>
        <LibIuhButton variant="contained" onClick={() => router.replace("/login")} sx={buttonContainedTextTransformBorderRadiusSx}>
          Quay lại Đăng nhập
        </LibIuhButton>
      </LibIuhPaper>
    </LibIuhContainer>
  );
}
