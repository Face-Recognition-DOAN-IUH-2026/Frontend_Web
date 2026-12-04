"use client";



import { LIB_IUH_COLORS, LIB_IUH_LEGACY_COLORS } from "@/constants/colors";
import { LibIuhAlert, LibIuhAvatar, LibIuhBox, LibIuhButton, LibIuhCard, LibIuhCardContent, LibIuhChip, LibIuhCircularProgress, LibIuhDialog, LibIuhDialogActions, LibIuhDialogContent, LibIuhDialogTitle, LibIuhDivider, LibIuhGrid, LibIuhIconButton, LibIuhInputAdornment, LibIuhMenuItem, LibIuhPaper, LibIuhStack, LibIuhTab, LibIuhTabs, LibIuhTextField, LibIuhTooltip, LibIuhTypography, LibIuhSpacedStack, LibIuhCenteredStack, LibIuhBoldText } from "@/shared/primitives";
import React, { useState } from "react";
import { CardActionArea, CardMedia, alpha, useTheme } from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import NavigationOutlinedIcon from "@mui/icons-material/NavigationOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import PhotoLibraryOutlinedIcon from "@mui/icons-material/PhotoLibraryOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";

import type { NavigationArrowData, Room } from "@/lib/vr/tourData";
import { useToast } from "@/lib/toast-context";
import { styled } from "@mui/material/styles";

const boxLayoutSx = {
  width: 42,
  height: 42,
  borderRadius: 2,
  bgcolor: "rgba(48, 79, 254, 0.08)",
  color: LIB_IUH_COLORS.primary,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
} as const;
const chipHeightFontSizeSx = {
  height: 20,
  fontSize: "0.68rem",
  fontWeight: 700,
  bgcolor: "rgba(48, 79, 254, 0.1)",
  color: LIB_IUH_COLORS.primary,
} as const;
const tabsMtMinHeightSx = {
  mt: 1.5,
  minHeight: 44,
  "& .MuiTabs-indicator": { bgcolor: LIB_IUH_COLORS.primary, height: 3, borderRadius: "3px 3px 0 0" },
  "& .MuiTab-root": {
    textTransform: "none",
    fontWeight: 700,
    fontSize: "0.88rem",
    minHeight: 44,
    color: "text.secondary",
    "&.Mui-selected": { color: LIB_IUH_COLORS.primary, fontWeight: 700 },
  },
} as const;
const boxPositionHeightSx = { position: "relative", height: 130, bgcolor: LIB_IUH_LEGACY_COLORS["#0F172A"], overflow: "hidden" } as const;
const chipPositionTopSx = {
  position: "absolute",
  top: 8,
  left: 8,
  bgcolor: LIB_IUH_COLORS.primary,
  color: "white",
  fontWeight: 700,
  fontSize: "0.65rem",
  height: 20,
} as const;
const boxPositionHeightSx2 = {
  position: "relative",
  height: 160,
  borderRadius: 2,
  overflow: "hidden",
  bgcolor: LIB_IUH_LEGACY_COLORS["#0F172A"],
  border: "1px solid",
  borderColor: "divider",
} as const;

const dialogTitlePxPtSx = { px: 3, pt: 2.5, pb: 1.5, borderBottom: 1, borderColor: "divider" } as const;
const cameraAltOutlinedIconFontSizeSx = { fontSize: 24 } as const;
const iconButtonBorderBorderColorSx = { border: "1px solid", borderColor: "divider" } as const;
const dialogContentPMaxHeightSx = { p: 3, maxHeight: "68vh", overflowY: "auto" } as const;
const typographySubtitle2FontWeightColorSx = { fontWeight: 700, color: "text.secondary" } as const;
const cardMediaObjectFitSx = { objectFit: "cover" } as const;
const chipPositionBottomSx = {
  position: "absolute",
  bottom: 8,
  right: 8,
  bgcolor: "rgba(0,0,0,0.7)",
  color: "white",
  fontWeight: 700,
  fontSize: "0.68rem",
  height: 22,
} as const;
const cardContentPSx = { p: 2, "&:last-child": { pb: 2 } } as const;
const typographySubtitle1FontWeightLineHeightSx = { fontWeight: 700, lineHeight: 1.2 } as const;
const typographyCaptionFontFamilyColorSx = { fontFamily: "monospace", color: "text.secondary", display: "block", mt: 0.5 } as const;
const dividerMySx = { my: 1.5 } as const;
const buttonOutlinedBorderRadiusFontSizeSx = { borderRadius: 1.5, fontSize: "0.75rem", fontWeight: 700, textTransform: "none" } as const;
const iconButtonColorSx = { color: "primary.main" } as const;
const iconButtonColorSx2 = { color: "error.main" } as const;
const alertBorderRadiusSx = { borderRadius: 2 } as const;
const paperOutlinedPBorderRadiusSx = { p: 2.5, borderRadius: 2.5 } as const;
const LibIuhPaperOutlinedPBorderRadius = styled(LibIuhPaper)(({ theme }) => theme.unstable_sx(paperOutlinedPBorderRadiusSx)) as typeof LibIuhPaper;
const typographySubtitle2FontWeightMbSx = { fontWeight: 700, mb: 1 } as const;
const gridAlignItemsSx = { alignItems: "center" } as const;
const imgWidthHeightStyle = { width: "100%", height: "100%", objectFit: "cover" } as const;
const chipPositionBottomSx2 = {
  position: "absolute",
  bottom: 8,
  left: 8,
  bgcolor: "rgba(0,0,0,0.75)",
  color: "white",
  fontWeight: 700,
  fontSize: "0.68rem",
} as const;
const buttonContainedBorderRadiusFontWeightSx = {
  borderRadius: 2,
  fontWeight: 700,
  textTransform: "none",
  bgcolor: "primary.main",
  "&:hover": { bgcolor: "primary.dark" },
} as const;
const boxDisplayFlexWrapSx = { display: "flex", flexWrap: "wrap", gap: 1 } as const;
const chipFontWeightFontSizeSx = { fontWeight: 700, fontSize: "0.72rem" } as const;
const stackAlignItemsJustifyContentSx = { alignItems: "center", justifyContent: "space-between", mb: 2 } as const;
const boxPTextAlignSx = { p: 2, textAlign: "center", bgcolor: "action.hover", borderRadius: 2 } as const;
const gridTextAlignSx = { textAlign: "right" } as const;
const stackJustifyContentSx = { justifyContent: "flex-end" } as const;
const buttonOutlinedBorderRadiusTextTransformSx = { borderRadius: 2, textTransform: "none", fontWeight: 700 } as const;
const LibIuhButtonOutlinedBorderRadiusTextTransform = styled(LibIuhButton)(({ theme }) => theme.unstable_sx(buttonOutlinedBorderRadiusTextTransformSx)) as typeof LibIuhButton;
const dialogActionsPxPySx = { px: 3, py: 2, borderTop: 1, borderColor: "divider", justifyContent: "space-between" } as const;
const buttonBorderRadiusTextTransformSx = { borderRadius: 2, textTransform: "none", fontWeight: 600 } as const;

interface AdminTourModalProps {
  open: boolean;
  onClose: () => void;
  rooms: Record<string, Room>;
  currentRoomId: string;
  onSelectRoom: (roomId: string) => void;
  onSaveRooms: (newRooms: Record<string, Room>) => Promise<boolean>;
  onResetDefault: () => Promise<boolean>;
  availableImages: string[];
}

export default function LibIuhAdminTourModal({
  open,
  onClose,
  rooms,
  currentRoomId,
  onSelectRoom,
  onSaveRooms,
  onResetDefault,
  availableImages = [],
}: AdminTourModalProps) {
  const theme = useTheme();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<number>(0);
  const [localRooms, setLocalRooms] = useState<Record<string, Room>>(rooms);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Form State for editing / creating room
  const [formName, setFormName] = useState("");
  const [formId, setFormId] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formLeftRoomId, setFormLeftRoomId] = useState("");
  const [formRightRoomId, setFormRightRoomId] = useState("");
  const [formArrows, setFormArrows] = useState<NavigationArrowData[]>([]);

  // Keep local rooms in sync when modal opens
  React.useEffect(() => {
    if (open) {
      setLocalRooms(rooms);
      setEditingRoomId(null);
      setActiveTab(0);
    }
  }, [open, rooms]);

  const handleStartEdit = (room: Room) => {
    setEditingRoomId(room.id);
    setFormId(room.id);
    setFormName(room.name);
    setFormImageUrl(room.imageUrl);
    setFormLeftRoomId(room.leftRoomId || "");
    setFormRightRoomId(room.rightRoomId || "");
    setFormArrows(JSON.parse(JSON.stringify(room.navigationArrows || [])));
    setActiveTab(1);
  };

  const handleStartCreate = () => {
    const nextIdx = Object.keys(localRooms).length + 1;
    const newId = `room${Date.now().toString().slice(-4)}`;
    setEditingRoomId(null);
    setFormId(newId);
    setFormName(`KHU VỰC MỚI ${nextIdx}`);
    setFormImageUrl(availableImages[0] || "/VRLIB/LIB1.jpg");
    setFormLeftRoomId("");
    setFormRightRoomId("");
    setFormArrows([]);
    setActiveTab(1);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/vr/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Tải ảnh lên thất bại");
      }

      setFormImageUrl(data.url);
      toast("Đã tải ảnh toàn cảnh 360° lên thành công!", "success");
    } catch (err: any) {
      toast(err.message || "Lỗi khi tải ảnh", "error");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveCurrentRoomForm = () => {
    if (!formId.trim()) {
      toast("Mã định danh phòng không được để trống", "warning");
      return;
    }
    if (!formName.trim()) {
      toast("Tên phòng không được để trống", "warning");
      return;
    }
    if (!formImageUrl.trim()) {
      toast("Vui lòng chọn hoặc tải lên ảnh 360°", "warning");
      return;
    }

    const updatedRoom: Room = {
      id: formId.trim(),
      name: formName.trim().toUpperCase(),
      imageUrl: formImageUrl.trim(),
      defaultRotation: [0, 0, 0],
      leftRoomId: formLeftRoomId || undefined,
      rightRoomId: formRightRoomId || undefined,
      navigationArrows: formArrows,
    };

    setLocalRooms((prev) => {
      const copy = { ...prev };
      // If we changed ID, delete the old one
      if (editingRoomId && editingRoomId !== updatedRoom.id) {
        delete copy[editingRoomId];
      }
      copy[updatedRoom.id] = updatedRoom;
      return copy;
    });

    toast(`Đã cập nhật thông tin phòng "${updatedRoom.name}"`, "success");
    setActiveTab(0);
    setEditingRoomId(null);
  };

  const handleDeleteRoom = (roomId: string) => {
    if (Object.keys(localRooms).length <= 1) {
      toast("Tour phải có ít nhất 1 khu vực, không thể xóa phòng duy nhất", "warning");
      return;
    }

    const roomName = localRooms[roomId]?.name || roomId;
    if (confirm(`Bạn có chắc chắn muốn xóa khu vực "${roomName}" khỏi tour không?`)) {
      setLocalRooms((prev) => {
        const copy = { ...prev };
        delete copy[roomId];
        return copy;
      });
      toast(`Đã xóa khu vực "${roomName}"`, "info");
      if (editingRoomId === roomId) {
        setEditingRoomId(null);
        setActiveTab(0);
      }
    }
  };

  // Add a new navigation arrow inside the room
  const handleAddArrow = () => {
    const otherRooms = Object.values(localRooms).filter((r) => r.id !== formId);
    if (otherRooms.length === 0) {
      toast("Cần có thêm phòng khác để tạo mũi tên chuyển tiếp", "warning");
      return;
    }

    const target = otherRooms[0];
    const newArrow: NavigationArrowData = {
      id: `arrow_${formId}_to_${target.id}_${Date.now().toString().slice(-3)}`,
      position: [0, -1.5, -5.0],
      rotation: 0,
      targetRoomId: target.id,
      label: target.name,
      previewUrl: target.imageUrl,
    };

    setFormArrows((prev) => [...prev, newArrow]);
  };

  const handleRemoveArrow = (arrowId: string) => {
    setFormArrows((prev) => prev.filter((a) => a.id !== arrowId));
  };

  const handleArrowChange = (index: number, field: keyof NavigationArrowData, value: any) => {
    setFormArrows((prev) => {
      const copy = [...prev];
      const arrow = { ...copy[index] };
      (arrow as any)[field] = value;

      // Auto update label & previewUrl if target room changed
      if (field === "targetRoomId") {
        const target = localRooms[value];
        if (target) {
          arrow.label = target.name;
          arrow.previewUrl = target.imageUrl;
        }
      }

      copy[index] = arrow;
      return copy;
    });
  };

  const handleFinalSave = async () => {
    setSaving(true);
    try {
      const ok = await onSaveRooms(localRooms);
      if (ok) {
        toast("Đã lưu và xuất bản cấu hình VR Tour thành công!", "success");
        onClose();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = async () => {
    if (confirm("Khôi phục toàn bộ 5 khu vực ban đầu của Thư viện IUH? Các ảnh và phòng tùy chỉnh thêm sẽ bị xóa.")) {
      setSaving(true);
      try {
        const ok = await onResetDefault();
        if (ok) {
          toast("Đã khôi phục tour VR 3D về cấu hình mặc định!", "success");
          onClose();
        }
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <LibIuhDialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3.5,
            bgcolor: "background.paper",
            backgroundImage: "none",
            overflow: "hidden",
          },
        },
      }}
    >
      {/* Dialog Header */}
      <LibIuhDialogTitle sx={dialogTitlePxPtSx}>
        <LibIuhSpacedStack direction="row" spacing={1.5}>
          <LibIuhCenteredStack direction="row" spacing={1.5}>
            <LibIuhBox
              sx={boxLayoutSx}
            >
              <CameraAltOutlinedIcon sx={cameraAltOutlinedIconFontSizeSx} />
            </LibIuhBox>
            <LibIuhBox>
              <LibIuhCenteredStack direction="row" spacing={1}>
                <LibIuhBoldText variant="h6">
                  Quản lý Không gian Tham quan VR 360°
                </LibIuhBoldText>
                <LibIuhChip
                  size="small"
                  label="QUẢN TRỊ VIÊN"
                  sx={chipHeightFontSizeSx}
                />
              </LibIuhCenteredStack>
              <LibIuhTypography variant="caption" color="text.secondary">
                Thay đổi ảnh toàn cảnh, thêm khu vực mới hoặc tùy chỉnh mũi tên điều hướng dưới sàn
              </LibIuhTypography>
            </LibIuhBox>
          </LibIuhCenteredStack>

          <LibIuhIconButton onClick={onClose} size="small" sx={iconButtonBorderBorderColorSx}>
            <CloseIcon fontSize="small" />
          </LibIuhIconButton>
        </LibIuhSpacedStack>

        {/* Tab Navigation */}
        <LibIuhTabs
          value={activeTab}
          onChange={(_, val) => setActiveTab(val)}
          sx={tabsMtMinHeightSx}
        >
          <LibIuhTab label={`Danh sách khu vực (${Object.keys(localRooms).length})`} />
          <LibIuhTab label={editingRoomId ? `Chỉnh sửa: ${localRooms[editingRoomId]?.name || ""}` : "+ Thêm khu vực mới"} />
        </LibIuhTabs>
      </LibIuhDialogTitle>

      <LibIuhDialogContent sx={dialogContentPMaxHeightSx}>
        {/* TAB 0: DANH SÁCH KHU VỰC HIỆN TẠI */}
        {activeTab === 0 && (
          <LibIuhStack spacing={2.5}>
            <LibIuhSpacedStack direction="row">
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightColorSx}>
                Tất cả các phòng và khu vực có trong Tour VR 360°:
              </LibIuhTypography>
              <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" startIcon={<AddIcon />} onClick={handleStartCreate} sx={{
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: "none",
                  background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
                }}
              >Th?m m?i khu vực</LibIuhButton>
            </LibIuhSpacedStack>

            <LibIuhGrid container spacing={2}>
              {Object.values(localRooms).map((room) => {
                const isCurrent = room.id === currentRoomId;
                const arrowCount = room.navigationArrows?.length || 0;

                return (
                  <LibIuhGrid size={{ xs: 12, sm: 6 }} key={room.id}>
                    <LibIuhCard
                      variant="outlined"
                      sx={{
                        borderRadius: 1,
                        borderColor: isCurrent ? LIB_IUH_COLORS.primary : "divider",
                        borderWidth: isCurrent ? 2 : 1,
                        transition: "all 0.2s ease",
                        "&:hover": { borderColor: "primary.main", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" },
                      }}
                    >
                      <LibIuhBox sx={boxPositionHeightSx}>
                        <CardMedia
                          component="img"
                          height="130"
                          image={room.imageUrl}
                          alt={room.name}
                          sx={cardMediaObjectFitSx}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "https://placehold.co/600x300/1e293b/ffffff?text=360+Panorama";
                          }}
                        />
                        {isCurrent && (
                          <LibIuhChip
                            size="small"
                            label="ĐANG XEM"
                            sx={chipPositionTopSx}
                          />
                        )}
                        <LibIuhChip
                          size="small"
                          label={`${arrowCount} mũi tên chuyển`}
                          sx={chipPositionBottomSx}
                        />
                      </LibIuhBox>

                      <LibIuhCardContent sx={cardContentPSx}>
                        <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightLineHeightSx}>
                          {room.name}
                        </LibIuhTypography>
                        <LibIuhTypography variant="caption" sx={typographyCaptionFontFamilyColorSx}>
                          ID: {room.id} · Ảnh: {room.imageUrl.split("/").pop()}
                        </LibIuhTypography>

                        <LibIuhDivider sx={dividerMySx} />

                        <LibIuhSpacedStack direction="row" spacing={1}>
                          <LibIuhButton
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityOutlinedIcon />}
                            onClick={() => {
                              onSelectRoom(room.id);
                              onClose();
                            }}
                            sx={buttonOutlinedBorderRadiusFontSizeSx}
                          >
                            Xem phòng này
                          </LibIuhButton>

                          <LibIuhStack direction="row" spacing={0.5}>
                            <LibIuhTooltip title="Chỉnh sửa thông tin và ảnh">
                              <LibIuhIconButton size="small" onClick={() => handleStartEdit(room)} sx={iconButtonColorSx}>
                                <EditOutlinedIcon fontSize="small" />
                              </LibIuhIconButton>
                            </LibIuhTooltip>
                            <LibIuhTooltip title="Xóa khu vực này">
                              <LibIuhIconButton size="small" onClick={() => handleDeleteRoom(room.id)} sx={iconButtonColorSx2}>
                                <DeleteOutlineIcon fontSize="small" />
                              </LibIuhIconButton>
                            </LibIuhTooltip>
                          </LibIuhStack>
                        </LibIuhSpacedStack>
                      </LibIuhCardContent>
                    </LibIuhCard>
                  </LibIuhGrid>
                );
              })}
            </LibIuhGrid>
          </LibIuhStack>
        )}

        {/* TAB 1: FORM CHỈNH SỬA / THÊM MỚI PHÒNG */}
        {activeTab === 1 && (
          <LibIuhStack spacing={3}>
            <LibIuhAlert severity="info" sx={alertBorderRadiusSx}>
              Bạn có thể tải ảnh chụp toàn cảnh 360° (Equirectangular Panorama) từ máy tính hoặc chọn ảnh có sẵn trong thư viện.
            </LibIuhAlert>

            <LibIuhGrid container spacing={2}>
              <LibIuhGrid size={{ xs: 12, sm: 8 }}>
                <LibIuhTextField
                  label="Tên khu vực (Hiển thị trong Tour)"
                  placeholder="VD: PHÒNG ĐỌC TỰ DO TẦNG 2"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  fullWidth
                  size="small"
                  required
                />
              </LibIuhGrid>
              <LibIuhGrid size={{ xs: 12, sm: 4 }}>
                <LibIuhTextField
                  label="Mã định danh (ID phòng)"
                  placeholder="VD: room6"
                  value={formId}
                  onChange={(e) => setFormId(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                  fullWidth
                  size="small"
                  required
                  slotProps={{
                    htmlInput: { style: { fontFamily: "monospace", fontWeight: 700 } },
                  }}
                />
              </LibIuhGrid>
            </LibIuhGrid>

            {/* Khung Tải / Chọn Ảnh 360° */}
            <LibIuhPaperOutlinedPBorderRadius variant="outlined">
              <LibIuhTypography variant="subtitle2" sx={typographySubtitle2FontWeightMbSx}>
                Ảnh toàn cảnh 360° (Panorama Image)
              </LibIuhTypography>

              <LibIuhGrid container spacing={2} sx={gridAlignItemsSx}>
                <LibIuhGrid size={{ xs: 12, md: 5 }}>
                  <LibIuhBox
                    sx={boxPositionHeightSx2}
                  >
                    <img
                      src={formImageUrl || "/VRLIB/LIB1.jpg"}
                      alt="360 Preview"
                      style={imgWidthHeightStyle}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://placehold.co/600x300/1e293b/ffffff?text=Panorama+Image";
                      }}
                    />
                    <LibIuhChip
                      size="small"
                      label="Xem trước 360°"
                      sx={chipPositionBottomSx2}
                    />
                  </LibIuhBox>
                </LibIuhGrid>

                <LibIuhGrid size={{ xs: 12, md: 7 }}>
                  <LibIuhStack spacing={1.5}>
                    {/* Upload Button */}
                    <LibIuhButton
                      variant="contained"
                      component="label"
                      startIcon={uploading ? <LibIuhCircularProgress size={16} color="inherit" /> : <CloudUploadOutlinedIcon />}
                      disabled={uploading}
                      sx={buttonContainedBorderRadiusFontWeightSx}
                    >
                      {uploading ? "Đang tải ảnh lên..." : "Tải ảnh 360° từ máy tính (.jpg, .png)"}
                      <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
                    </LibIuhButton>

                    <LibIuhTypography variant="caption" color="text.secondary">
                      Hoặc chọn nhanh từ các ảnh sẵn có trong thư viện:
                    </LibIuhTypography>

                    {/* Quick photo selector pills */}
                    <LibIuhBox sx={boxDisplayFlexWrapSx}>
                      {availableImages.map((img) => {
                        const filename = img.split("/").pop() || img;
                        const isSelected = formImageUrl === img;
                        return (
                          <LibIuhChip
                            key={img}
                            label={filename}
                            size="small"
                            clickable
                            onClick={() => setFormImageUrl(img)}
                            color={isSelected ? "primary" : "default"}
                            variant={isSelected ? "filled" : "outlined"}
                            sx={chipFontWeightFontSizeSx}
                          />
                        );
                      })}
                    </LibIuhBox>

                    {/* Custom URL Input */}
                    <LibIuhTextField
                      label="Đường dẫn ảnh URL"
                      value={formImageUrl}
                      onChange={(e) => setFormImageUrl(e.target.value)}
                      fullWidth
                      size="small"
                      slotProps={{
                        htmlInput: { style: { fontFamily: "monospace", fontSize: "0.8rem" } },
                      }}
                    />
                  </LibIuhStack>
                </LibIuhGrid>
              </LibIuhGrid>
            </LibIuhPaperOutlinedPBorderRadius>

            {/* Mũi tên điều hướng dưới sàn 3D */}
            <LibIuhPaperOutlinedPBorderRadius variant="outlined">
              <LibIuhStack direction="row" sx={stackAlignItemsJustifyContentSx}>
                <LibIuhBox>
                  <LibIuhBoldText variant="subtitle2">
                    Mũi tên điều hướng dưới sàn 3D ({formArrows.length})
                  </LibIuhBoldText>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Khi độc giả bấm vào mũi tên màu vàng cam dưới sàn sẽ di chuyển sang phòng đích
                  </LibIuhTypography>
                </LibIuhBox>
                <LibIuhButton variant="contained" color="primary" data-appearance="solid" size="small" startIcon={<AddIcon />} onClick={handleAddArrow}
                >Th?m m?i mũi tên</LibIuhButton>
              </LibIuhStack>

              {formArrows.length === 0 ? (
                <LibIuhBox sx={boxPTextAlignSx}>
                  <LibIuhTypography variant="caption" color="text.secondary">
                    Phòng này chưa có mũi tên di chuyển nào. Bấm &quot;Thêm mũi tên&quot; để liên kết sang khu vực khác.
                  </LibIuhTypography>
                </LibIuhBox>
              ) : (
                <LibIuhStack spacing={1.5}>
                  {formArrows.map((arrow, idx) => (
                    <LibIuhPaper
                      key={arrow.id || idx}
                      variant="outlined"
                      sx={{ p: 1.5, borderRadius: 2, bgcolor: (t) => (t.palette.mode === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)") }}
                    >
                      <LibIuhGrid container spacing={1.5} sx={gridAlignItemsSx}>
                        <LibIuhGrid size={{ xs: 12, sm: 5 }}>
                          <LibIuhTextField
                            select
                            label="Dẫn sang phòng đích"
                            value={arrow.targetRoomId}
                            onChange={(e) => handleArrowChange(idx, "targetRoomId", e.target.value)}
                            fullWidth
                            size="small"
                          >
                            {Object.values(localRooms)
                              .filter((r) => r.id !== formId)
                              .map((r) => (
                                <LibIuhMenuItem key={r.id} value={r.id}>
                                  {r.name} ({r.id})
                                </LibIuhMenuItem>
                              ))}
                          </LibIuhTextField>
                        </LibIuhGrid>

                        <LibIuhGrid size={{ xs: 8, sm: 5 }}>
                          <LibIuhTextField
                            label="Nhãn hiển thị khi hover"
                            value={arrow.label}
                            onChange={(e) => handleArrowChange(idx, "label", e.target.value)}
                            fullWidth
                            size="small"
                          />
                        </LibIuhGrid>

                        <LibIuhGrid size={{ xs: 4, sm: 2 }} sx={gridTextAlignSx}>
                          <LibIuhTooltip title="Xóa mũi tên này">
                            <LibIuhIconButton size="small" color="error" onClick={() => handleRemoveArrow(arrow.id)}>
                              <DeleteOutlineIcon fontSize="small" />
                            </LibIuhIconButton>
                          </LibIuhTooltip>
                        </LibIuhGrid>
                      </LibIuhGrid>
                    </LibIuhPaper>
                  ))}
                </LibIuhStack>
              )}
            </LibIuhPaperOutlinedPBorderRadius>

            {/* Nút thao tác của Tab Form */}
            <LibIuhStack direction="row" spacing={1.5} sx={stackJustifyContentSx}>
              <LibIuhButtonOutlinedBorderRadiusTextTransform
                variant="outlined"
                onClick={() => {
                  setActiveTab(0);
                  setEditingRoomId(null);
                }}
              >
                Quay lại danh sách
              </LibIuhButtonOutlinedBorderRadiusTextTransform>
              <LibIuhButton
                variant="contained"
                onClick={handleSaveCurrentRoomForm}
                sx={{
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: "none",
                  background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
                }}
              >
                Lưu khu vực này vào Tour
              </LibIuhButton>
            </LibIuhStack>
          </LibIuhStack>
        )}
      </LibIuhDialogContent>

      {/* Dialog Footer Actions */}
      <LibIuhDialogActions sx={dialogActionsPxPySx}>
        <LibIuhButtonOutlinedBorderRadiusTextTransform
          variant="outlined"
          color="error"
          size="small"
          startIcon={<RestartAltOutlinedIcon />}
          onClick={handleResetToDefault}
          disabled={saving}
        >
          Khôi phục 5 phòng gốc
        </LibIuhButtonOutlinedBorderRadiusTextTransform>

        <LibIuhStack direction="row" spacing={1.5}>
          <LibIuhButton onClick={onClose} disabled={saving} sx={buttonBorderRadiusTextTransformSx}>
            Đóng
          </LibIuhButton>
          <LibIuhButton
            variant="contained"
            startIcon={saving ? <LibIuhCircularProgress size={16} color="inherit" /> : <SaveOutlinedIcon />}
            onClick={handleFinalSave}
            disabled={saving}
            sx={{
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
              px: 3,
              background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primary} 0%, ${LIB_IUH_COLORS.primaryDark} 100%)`,
              boxShadow: "0 4px 14px rgba(48, 79, 254,0.3)",
              "&:hover": { background: `linear-gradient(135deg, ${LIB_IUH_COLORS.primaryDark} 0%, ${LIB_IUH_LEGACY_COLORS["#500000"]} 100%)` },
            }}
          >
            {saving ? "Đang lưu cấu hình..." : "Lưu & Xuất bản Tour 3D"}
          </LibIuhButton>
        </LibIuhStack>
      </LibIuhDialogActions>
    </LibIuhDialog>
  );
}
