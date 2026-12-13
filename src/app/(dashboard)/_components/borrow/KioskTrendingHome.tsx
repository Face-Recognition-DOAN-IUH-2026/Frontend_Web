"use client";

import React, { useEffect, useState } from "react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import FaceOutlinedIcon from "@mui/icons-material/FaceOutlined";
import LocalFireDepartmentOutlinedIcon from "@mui/icons-material/LocalFireDepartmentOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import {
  LibIuhAvatar,
  LibIuhBox,
  LibIuhButton,
  LibIuhCard,
  LibIuhCardContent,
  LibIuhChip,
  LibIuhCircularProgress,
  LibIuhPaper,
  LibIuhStack,
  LibIuhTypography,
  LibIuhSpacedStack,
} from "@/shared/primitives";
import api from "@/lib/api-client";

interface TrendingBook {
  id: string;
  isbn: string;
  title: string;
  author: string | null;
  cover_url: string | null;
  categories: string | null;
  shelf_location: string | null;
  available_copies: number;
  total_copies: number;
  borrow_count: number;
}

export function KioskTrendingHome({
  onStartBorrow,
  onOpenChatbot,
}: {
  onStartBorrow: () => void;
  onOpenChatbot: () => void;
}) {
  const [books, setBooks] = useState<TrendingBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getTrendingBooks(30, 12)
      .then((res) => {
        if (active) setBooks(res?.items || []);
      })
      .catch(() => {
        if (active) setBooks([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <LibIuhStack spacing={3}>
      <LibIuhPaper
        variant="outlined"
        sx={{
          p: { xs: 2.5, md: 3.5 },
          borderRadius: 2.5,
          background: (t) =>
            t.palette.mode === "dark"
              ? "linear-gradient(135deg, rgba(37,99,235,0.22), rgba(16,185,129,0.12))"
              : "linear-gradient(135deg, rgba(37,99,235,0.08), rgba(16,185,129,0.06))",
          borderColor: "primary.light",
        }}
      >
        <LibIuhStack
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={{ alignItems: { xs: "flex-start", md: "center" }, justifyContent: "space-between" }}
        >
          <LibIuhStack spacing={0.75}>
            <LibIuhChip
              size="small"
              color="primary"
              icon={<LocalFireDepartmentOutlinedIcon />}
              label="Trạm tự mượn thông minh"
              sx={{ alignSelf: "flex-start", fontWeight: 700 }}
            />
            <LibIuhTypography variant="h5" sx={{ fontWeight: 800 }}>
              Khám phá sách xu hướng & Tự mượn nhanh
            </LibIuhTypography>
            <LibIuhTypography variant="body2" color="text.secondary">
              Xem các đầu sách được bạn đọc mượn nhiều nhất 30 ngày qua, sau đó quét khuôn mặt và mã vạch sách để mượn ngay.
            </LibIuhTypography>
          </LibIuhStack>

          <LibIuhStack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ flexShrink: 0 }}>
            <LibIuhButton
              variant="contained"
              size="large"
              startIcon={<FaceOutlinedIcon />}
              onClick={onStartBorrow}
              sx={{ fontWeight: 700, textTransform: "none", borderRadius: 2, px: 3, whiteSpace: "nowrap" }}
            >
              Quét mặt để mượn sách
            </LibIuhButton>
            <LibIuhButton
              variant="outlined"
              size="large"
              startIcon={<AutoAwesomeOutlinedIcon />}
              onClick={onOpenChatbot}
              sx={{ fontWeight: 700, textTransform: "none", borderRadius: 2, px: 2.5, whiteSpace: "nowrap" }}
            >
              Hỏi trợ lý AI
            </LibIuhButton>
          </LibIuhStack>
        </LibIuhStack>
      </LibIuhPaper>

      <LibIuhStack spacing={1.5}>
        <LibIuhSpacedStack direction="row" sx={{ alignItems: "center" }}>
          <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <LocalFireDepartmentOutlinedIcon color="warning" />
            <LibIuhTypography variant="h6" sx={{ fontWeight: 800 }}>
              Sách gợi ý theo xu hướng
            </LibIuhTypography>
          </LibIuhStack>
          <LibIuhChip size="small" variant="outlined" label="30 ngày gần nhất" />
        </LibIuhSpacedStack>

        {loading ? (
          <LibIuhPaper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
            <LibIuhCircularProgress size={28} />
          </LibIuhPaper>
        ) : books.length === 0 ? (
          <LibIuhPaper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
            <LibIuhTypography variant="body2" color="text.secondary">
              Chưa có dữ liệu xu hướng. Nhấn &quot;Quét mặt để mượn sách&quot; để bắt đầu.
            </LibIuhTypography>
          </LibIuhPaper>
        ) : (
          <LibIuhBox
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 2,
            }}
          >
            {books.map((book, idx) => (
              <LibIuhCard
                key={book.id}
                variant="outlined"
                sx={{ borderRadius: 2.5, height: "100%", display: "flex", flexDirection: "column" }}
              >
                <LibIuhCardContent sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.25, flex: 1 }}>
                  <LibIuhStack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
                    {book.cover_url ? (
                      <LibIuhBox
                        component="img"
                        src={book.cover_url}
                        alt={book.title}
                        sx={{ width: 54, height: 76, objectFit: "cover", borderRadius: 1, flexShrink: 0, bgcolor: "background.default" }}
                      />
                    ) : (
                      <LibIuhAvatar variant="rounded" sx={{ width: 54, height: 76, flexShrink: 0, bgcolor: "action.hover" }}>
                        <MenuBookOutlinedIcon />
                      </LibIuhAvatar>
                    )}
                    <LibIuhStack spacing={0.5} sx={{ minWidth: 0, flex: 1 }}>
                      <LibIuhChip
                        size="small"
                        color={idx < 3 ? "warning" : "default"}
                        label={book.borrow_count > 0 ? `#${idx + 1} · ${book.borrow_count} lượt mượn` : "Đề xuất"}
                        sx={{ alignSelf: "flex-start", height: 20, fontSize: 10, fontWeight: 700 }}
                      />
                      <LibIuhTypography variant="body2" sx={{ fontWeight: 800, lineHeight: 1.3 }} noWrap title={book.title}>
                        {book.title}
                      </LibIuhTypography>
                      <LibIuhTypography variant="caption" color="text.secondary" noWrap>
                        {book.author || "Chưa rõ tác giả"}
                      </LibIuhTypography>
                    </LibIuhStack>
                  </LibIuhStack>

                  <LibIuhSpacedStack direction="row" sx={{ mt: "auto", alignItems: "center", pt: 0.5 }}>
                    <LibIuhStack direction="row" spacing={0.5} sx={{ alignItems: "center", minWidth: 0 }}>
                      <LocationOnOutlinedIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                      <LibIuhTypography variant="caption" color="text.secondary" noWrap>
                        {book.shelf_location || "Xem tại quầy"}
                      </LibIuhTypography>
                    </LibIuhStack>
                    <LibIuhChip
                      size="small"
                      color={book.available_copies > 0 ? "success" : "default"}
                      variant="outlined"
                      label={book.available_copies > 0 ? `Còn ${book.available_copies}` : "Hết bản"}
                      sx={{ height: 20, fontSize: 10, fontWeight: 700 }}
                    />
                  </LibIuhSpacedStack>
                </LibIuhCardContent>
              </LibIuhCard>
            ))}
          </LibIuhBox>
        )}
      </LibIuhStack>
    </LibIuhStack>
  );
}
