"use client";




import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhPaper, LibIuhStack, LibIuhTypography } from "@/shared/primitives";
import UsersIcon from "@mui/icons-material/GroupsOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import AlertIcon from "@mui/icons-material/WarningAmberOutlined";

const usersIconFontSizeColorSx = { fontSize: 20, color: "primary.main" } as const;
const bookIconFontSizeColorSx = { fontSize: 20, color: "secondary.main" } as const;
const boxLayoutSx = { display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 } as const;
const typographyCaptionFontWeightTextTransformSx = { fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, display: "block" } as const;
const boxLayoutSx2 = {
  width: 38,
  height: 38,
  borderRadius: 1.5,
  bgcolor: "action.hover",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;

interface ReturnMetricsProps {
  totals: {
    borrowers: number;
    books: number;
    overdue: number;
  };
}

export default function ReturnMetricsBar({ totals }: ReturnMetricsProps) {
  const items = [
    {
      key: "borrowers",
      label: "Độc giả đang mượn",
      value: totals.borrowers,
      icon: <UsersIcon sx={usersIconFontSizeColorSx} />,
      color: "primary.main",
      accentColor: LIB_IUH_COLORS.primary,
    },
    {
      key: "books",
      label: "Sách đang mượn",
      value: totals.books,
      icon: <BookIcon sx={bookIconFontSizeColorSx} />,
      color: "secondary.main",
      accentColor: LIB_IUH_COLORS.text,
    },
    {
      key: "overdue",
      label: "Sách quá hạn",
      value: totals.overdue,
      icon: <AlertIcon sx={{ fontSize: 20, color: totals.overdue > 0 ? "error.main" : "text.secondary" }} />,
      color: totals.overdue > 0 ? "error.main" : "text.secondary",
      accentColor: totals.overdue > 0 ? LIB_IUH_LEGACY_COLORS["#DC2626"] : LIB_IUH_LEGACY_COLORS["#64748B"],
    },
  ];

  return (
    <LibIuhBox sx={boxLayoutSx}>
      {items.map((item) => (
        <LibIuhPaper
          key={item.key}
          variant="outlined"
          sx={{
            p: 2,
            borderRadius: 2,
            bgcolor: "background.paper",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "border-color 0.2s ease",
            "&:hover": {
              borderColor: item.accentColor,
            },
          }}
        >
          <LibIuhBox>
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFontWeightTextTransformSx}>
              {item.label}
            </LibIuhTypography>
            <LibIuhTypography variant="h5" sx={{ fontWeight: 700, mt: 0.25, color: item.color }}>
              {item.value}
            </LibIuhTypography>
          </LibIuhBox>
          <LibIuhBox
            sx={boxLayoutSx2}
          >
            {item.icon}
          </LibIuhBox>
        </LibIuhPaper>
      ))}
    </LibIuhBox>
  );
}
