"use client";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";




import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhBox, LibIuhButton, LibIuhDivider, LibIuhStack, LibIuhToggleButton, LibIuhToggleButtonGroup, LibIuhTooltip } from "@/shared/primitives";
import FileDownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import FileUploadIcon from "@mui/icons-material/FileUploadOutlined";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import FilterListIcon from "@mui/icons-material/FilterList";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import type { FilterValue } from "@/app/(dashboard)/patrons/page";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";

const buttonContainedBorderRadiusFontWeightSx = {
    borderRadius: 2,
    fontWeight: 700,
    px: 2.25,
    py: 0.85,
    fontSize: "0.85rem",
    textTransform: "none",
    whiteSpace: "nowrap",
    bgcolor: LIB_IUH_COLORS.primary,
    boxShadow: "0 2px 8px rgba(48, 79, 254, 0.25)",
    "&:hover": {
      bgcolor: LIB_IUH_COLORS.primaryDark,
      boxShadow: "0 4px 12px rgba(48, 79, 254, 0.35)",
    },
  } as const;

const boxBgcolorBorderRadiusSx = {
  bgcolor: "background.paper",
  borderRadius: 1,
  border: 1,
  borderColor: "divider",
  p: 2,
  display: "flex",
  flexDirection: "column",
  gap: 1.75,
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
} as const;
const stackAlignItemsJustifyContentSx = {
  alignItems: { xs: "stretch", sm: "center" },
  justifyContent: "space-between",
} as const;
const boxFlexWidthSx = { flex: 1, width: "100%", minWidth: 0 } as const;
const stackAlignItemsJustifyContentSx2 = {
  alignItems: "center",
  justifyContent: { xs: "flex-end", sm: "flex-end" },
  flexShrink: 0,
} as const;
const buttonOutlinedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 600,
  px: 1.75,
  py: 0.85,
  fontSize: "0.85rem",
  textTransform: "none",
  whiteSpace: "nowrap",
  borderColor: "divider",
  "&:hover": {
    borderColor: "text.primary",
    bgcolor: "action.hover",
  },
} as const;
const buttonOutlinedBorderRadiusFontWeightSx2 = {
  borderRadius: 2,
  fontWeight: 700,
  px: 2,
  py: 0.85,
  fontSize: "0.85rem",
  textTransform: "none",
  whiteSpace: "nowrap",
  borderWidth: 1.5,
  "&:hover": {
    borderWidth: 1.5,
    bgcolor: "primary.lighter",
  },
} as const;

interface PatronToolbarProps {
  query: string;
  onQueryChange: (q: string) => void;
  filter: FilterValue;
  onFilterChange: (f: FilterValue) => void;
  onImportExcel?: () => void;
  onDownloadTemplate?: () => void;
  onCreatePatron?: () => void;
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "active", label: "Hoạt động" },
  { value: "inactive", label: "Tạm khóa" },
  { value: "expired", label: "Hết hạn" },
  { value: "has_face", label: "Có khuôn mặt" },
  { value: "no_face", label: "Chưa có khuôn mặt" },
  { value: "deleted", label: "Đã xóa" },
];

export default function PatronToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  onImportExcel,
  onDownloadTemplate,
  onCreatePatron,
}: PatronToolbarProps) {
  const { can } = usePermission();
  const canCreate = can("patrons", "create");

  return (
    <LibIuhBox
      sx={boxBgcolorBorderRadiusSx}
    >
      <LibIuhFilterTabs value={filter} onChange={value => onFilterChange(value as FilterValue)} options={FILTERS} />
      {/* Tầng 1: Thanh tìm kiếm & Cụm nút Thao tác (Tải template, Import Excel) */}
      <LibIuhStack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={stackAlignItemsJustifyContentSx}
      >
        <LibIuhBox sx={boxFlexWidthSx}>
          <LibIuhSearchField
            value={query}
            onChange={onQueryChange}
            placeholder="Tìm theo tên, MSSV, mã thẻ..."
          />
        </LibIuhBox>

        <LibIuhStack
          direction="row"
          spacing={1}
          sx={stackAlignItemsJustifyContentSx2}
        >
          {onDownloadTemplate && (
            <LibIuhTooltip
              title={
                !canCreate
                  ? getPermissionDeniedReason("patrons", "create")
                  : "Tải file Excel mẫu (.xlsx) để nhập danh sách độc giả"
              }
            >
              <span>
                <LibIuhButton
                  variant="outlined"
                  color="inherit"
                  disabled={!canCreate}
                  startIcon={<FileDownloadIcon />}
                  onClick={onDownloadTemplate}
                  sx={buttonOutlinedBorderRadiusFontWeightSx}
                >
                  Tải File Mẫu
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          )}

          {onImportExcel && (
            <LibIuhTooltip
              title={
                !canCreate
                  ? getPermissionDeniedReason("patrons", "create")
                  : "Import độc giả hàng loạt từ bảng tính Excel"
              }
            >
              <span>
                <LibIuhButton
                  variant="outlined"
                  color="primary"
                  disabled={!canCreate}
                  startIcon={<FileUploadIcon />}
                  onClick={onImportExcel}
                  sx={buttonOutlinedBorderRadiusFontWeightSx2}
                >
                  Import Excel
                </LibIuhButton>
              </span>
            </LibIuhTooltip>
          )}

          {onCreatePatron && (
            <LibIuhTooltip
              title={
                !canCreate
                  ? getPermissionDeniedReason("patrons", "create")
                  : "Đăng ký thêm tài khoản độc giả mới"
              }
            >
              <span>
                <LibIuhButton variant="contained" color="primary" data-appearance="solid" disabled={!canCreate} startIcon={<PersonAddOutlinedIcon />} onClick={onCreatePatron} sx={buttonContainedBorderRadiusFontWeightSx}
                >Th?m m?i độc giả</LibIuhButton>
              </span>
            </LibIuhTooltip>
          )}
        </LibIuhStack>
      </LibIuhStack>

    </LibIuhBox>
  );
}
