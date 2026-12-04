'use client';



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhDialog, LibIuhDialogContent, LibIuhBox, LibIuhTypography, LibIuhIconButton, LibIuhStack, LibIuhDivider, LibIuhSemiboldText, LibIuhStartAlignedStack } from "@/shared/primitives";
import React from 'react';

import CloseIcon from '@mui/icons-material/Close';
import QRCodeIcon from '@mui/icons-material/QrCode2';
import PaymentIcon from '@mui/icons-material/Payments';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlineOutlined';

const qRCodeIconColorSx = { color: 'primary.main' } as const;
const paymentIconColorSx = { color: 'warning.main' } as const;
const locationOnIconColorSx = { color: 'error.main' } as const;
const checkCircleOutlineIconColorSx = { color: 'success.main' } as const;
const typographyH6FontWeightColorSx = { fontWeight: 700, color: 'white' } as const;
const typographyBody2ColorMtSx = { color: 'rgba(255,255,255,0.8)', mt: 0.5 } as const;
const iconButtonColorSx = { color: 'white' } as const;
const dialogContentPSx = { p: 3 } as const;
const boxBgcolorBorderRadiusSx = {
  bgcolor: 'action.hover',
  borderRadius: 2,
  p: 2,
  mb: 3,
} as const;
const typographySubtitle2MbSx = { mb: 0.5 } as const;
const typographyBody2MtSx = { mt: 0.5 } as const;
const typographyH4FontWeightColorSx = { fontWeight: 700, color: 'warning.main' } as const;
const stackMbSx = { mb: 3 } as const;
const boxLayoutSx = {
  width: 40,
  height: 40,
  borderRadius: '50%',
  bgcolor: 'action.hover',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
} as const;
const dividerMySx = { my: 2 } as const;
const boxBgcolorBorderSx = {
  bgcolor: 'action.hover',
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 2,
  p: 2,
} as const;
const typographyBody2ColorFontWeightSx = { color: 'text.primary', fontWeight: 500 } as const;

interface OverdueGuideModalProps {
  open: boolean;
  onClose: () => void;
  bookTitle?: string;
  fineAmount?: number;
  daysOverdue?: number;
}

const steps = [
  {
    icon: <QRCodeIcon sx={qRCodeIconColorSx} />,
    title: '1. Quét mã QR tại quầy',
    description: 'Đến quầy thư viện (Tầng 1, Khu A) và quét mã QR thanh toán.',
  },
  {
    icon: <PaymentIcon sx={paymentIconColorSx} />,
    title: '2. Thanh toán phí quá hạn',
    description: 'Thanh toán phí quá hạn qua ví điện tử hoặc tiền mặt.',
  },
  {
    icon: <LocationOnIcon sx={locationOnIconColorSx} />,
    title: '3. Trả sách tại quầy',
    description: 'Giao sách cho nhân viên thư viện để họ cập nhật hệ thống.',
  },
  {
    icon: <CheckCircleOutlineIcon sx={checkCircleOutlineIconColorSx} />,
    title: '4. Mở khóa thẻ',
    description: 'Sau khi thanh toán, thẻ của bạn sẽ được mở khóa tự động.',
  },
];

export default function LibIuhOverdueGuideModal({
  open,
  onClose,
  bookTitle,
  fineAmount,
  daysOverdue,
}: OverdueGuideModalProps) {
  return (
    <LibIuhDialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: 'blur(4px)',
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            transition: 'all 280ms cubic-bezier(0.16, 1, 0.3, 1) !important',
          },
        },
        paper: {
          sx: {
            borderRadius: 1,
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            transform: 'scale(1)',
            transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1) !important',
          },
        },
      }}
    >
      {/* Header */}
      <LibIuhBox
        sx={{
          background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
          p: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <LibIuhBox>
          <LibIuhTypography variant="h6" sx={typographyH6FontWeightColorSx}>
            Hướng dẫn xử lý phí quá hạn
          </LibIuhTypography>
          <LibIuhTypography variant="body2" sx={typographyBody2ColorMtSx}>
            Làm theo các bước dưới đây để mở khóa thẻ
          </LibIuhTypography>
        </LibIuhBox>
        <LibIuhIconButton onClick={onClose} sx={iconButtonColorSx}>
          <CloseIcon />
        </LibIuhIconButton>
      </LibIuhBox>

      <LibIuhDialogContent sx={dialogContentPSx}>
        {/* Book info */}
        {bookTitle && (
          <LibIuhBox
            sx={boxBgcolorBorderRadiusSx}
          >
            <LibIuhTypography variant="subtitle2" color="text.secondary" sx={typographySubtitle2MbSx}>
              Sách quá hạn
            </LibIuhTypography>
            <LibIuhSemiboldText variant="body1">
              {bookTitle}
            </LibIuhSemiboldText>
            {daysOverdue !== undefined && (
              <LibIuhTypography variant="body2" color="text.secondary" sx={typographyBody2MtSx}>
                Quá hạn {daysOverdue} ngày
              </LibIuhTypography>
            )}
          </LibIuhBox>
        )}

        {/* Fine amount */}
        {fineAmount !== undefined && (
          <LibIuhBox
            sx={{
              background: (t) => t.palette.mode === 'dark' ? 'rgba(217,119,6,0.15)' : `linear-gradient(135deg, ${LIB_IUH_LEGACY_COLORS["#FFF3E0"]} 0%, ${LIB_IUH_LEGACY_COLORS["#FFE0B2"]} 100%)`,
              border: '1px solid',
              borderColor: 'warning.main',
              borderRadius: 2,
              p: 2.5,
              textAlign: 'center',
              mb: 3,
            }}
          >
            <LibIuhTypography variant="body2" color="text.secondary" sx={typographySubtitle2MbSx}>
              Phí quá hạn cần thanh toán
            </LibIuhTypography>
            <LibIuhTypography variant="h4" sx={typographyH4FontWeightColorSx}>
              {fineAmount.toLocaleString('vi-VN')}đ
            </LibIuhTypography>
          </LibIuhBox>
        )}

        {/* Steps */}
        <LibIuhStack spacing={2.5} sx={stackMbSx}>
          {steps.map((step, index) => (
            <LibIuhStartAlignedStack key={index} direction="row" spacing={2}>
              <LibIuhBox
                sx={boxLayoutSx}
              >
                {step.icon}
              </LibIuhBox>
              <LibIuhBox>
                <LibIuhSemiboldText variant="subtitle2">
                  {step.title}
                </LibIuhSemiboldText>
                <LibIuhTypography variant="body2" color="text.secondary">
                  {step.description}
                </LibIuhTypography>
              </LibIuhBox>
            </LibIuhStartAlignedStack>
          ))}
        </LibIuhStack>

        <LibIuhDivider sx={dividerMySx} />

        {/* Footer info */}
        <LibIuhBox
          sx={boxBgcolorBorderSx}
        >
          <LibIuhTypography variant="body2" sx={typographyBody2ColorFontWeightSx}>
            <strong>Lưu ý:</strong> Sau khi thanh toán, vui lòng báo nhân viên thư viện để được mở khóa thẻ. Nếu bạn cần hỗ trợ, vui lòng liên hệ thư viện qua email hoặc số điện thoại trên thẻ thành viên.
          </LibIuhTypography>
        </LibIuhBox>
      </LibIuhDialogContent>
    </LibIuhDialog>
  );
}
