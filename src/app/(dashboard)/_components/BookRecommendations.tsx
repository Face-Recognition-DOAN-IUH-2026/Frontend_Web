"use client";


import type { AIBookRecommendation, AIBookRecommendationResponse, RecommendationSlotType } from "@/interface/Iai";
import { LibIuhAvatar, LibIuhBox, LibIuhCard, LibIuhCardContent, LibIuhChip, LibIuhCircularProgress, LibIuhIconButton, LibIuhLinearProgress, LibIuhPaper, LibIuhStack, LibIuhTypography, LibIuhCenteredStack, LibIuhSpacedStack, LibIuhFlexibleBox, LibIuhInlineRow } from "@/shared/primitives";
import { useEffect, useState } from "react";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import CloseIcon from "@mui/icons-material/CloseOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LightbulbIcon from "@mui/icons-material/LightbulbOutlined";
import api from "@/lib/api-client";
import { fadeInUp } from "@/lib/animations";

const SLOT_LABEL: Record<RecommendationSlotType, { label: string; color: "primary" | "info" | "warning" | "secondary" }> = {
  personalized: { label: "Dành cho bạn", color: "primary" },
  cohort: { label: "Cùng đọc", color: "info" },
  trending: { label: "Xu hướng", color: "warning" },
  explore: { label: "Khám phá", color: "secondary" },
};

const paperOutlinedPSx = { p: 3 } as const;
const autoAwesomeIconColorSx = { color: "primary.main" } as const;
const typographySubtitle1FontWeightSx = { fontWeight: 900 } as const;
const boxLayoutSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(5, 1fr)" },
  gap: 2,
} as const;
const cardContentPSx = { p: 2, "&:last-child": { pb: 2 } } as const;
const boxLayoutSx2 = { display: "flex", gap: 1.5, alignItems: "flex-start" } as const;
const boxWidthHeightSx = {
  width: 42,
  height: 58,
  objectFit: "cover",
  borderRadius: 0.5,
  flexShrink: 0,
  bgcolor: "background.default",
} as const;
const avatarRoundedWidthHeightSx = { width: 42, height: 58, bgcolor: "background.default", flexShrink: 0 } as const;
const typographyBody2FontWeightLineHeightSx = { fontWeight: 900, lineHeight: 1.3 } as const;
const chipMtHeightSx = { mt: 0.5, height: 18, fontSize: 10 } as const;
const lightbulbIconFontSizeColorSx = { fontSize: 14, color: "warning.main" } as const;
const typographyCaptionLineHeightSx = { lineHeight: 1.3 } as const;
const linearProgressDeterminateFlexHeightSx = { flex: 1, height: 4, borderRadius: 4 } as const;
const typographyCaptionFlexShrinkFontWeightSx = { flexShrink: 0, fontWeight: 700 } as const;

export default function BookRecommendations({
  studentCode,
  onClose,
}: {
  studentCode: string;
  onClose?: () => void;
}) {
  const [data, setData] = useState<AIBookRecommendationResponse | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentCode) return;
    setLoading(true);
    setError("");
    setLikedIds(new Set());
    setDismissedIds(new Set());
    api
      .getBookRecommendations(studentCode, { limit: 10 })
      .then(setData)
      .catch(() => setError("Không thể tải gợi ý sách"))
      .finally(() => setLoading(false));
  }, [studentCode]);

  const handleLike = (book: AIBookRecommendation) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      next.add(book.book_id);
      return next;
    });
    void api.trackRecommendationEvent({
      student_code: studentCode,
      book_id: book.book_id,
      isbn: book.isbn,
      event_type: "like",
      slot_type: book.slot_type,
    });
  };

  const handleDismiss = (book: AIBookRecommendation) => {
    setDismissedIds((prev) => {
      const next = new Set(prev);
      next.add(book.book_id);
      return next;
    });
    void api.trackRecommendationEvent({
      student_code: studentCode,
      book_id: book.book_id,
      isbn: book.isbn,
      event_type: "dismiss",
      slot_type: book.slot_type,
    });
  };

  if (loading) {
    return (
      <LibIuhPaper variant="outlined" sx={paperOutlinedPSx}>
        <LibIuhCenteredStack spacing={2}>
          <LibIuhCircularProgress size={24} />
          <LibIuhTypography variant="body2" color="text.secondary">AI đang phân tích sở thích đọc sách...</LibIuhTypography>
        </LibIuhCenteredStack>
      </LibIuhPaper>
    );
  }

  if (error) return null;

  const visible = (data?.recommendations || []).filter((b) => !dismissedIds.has(b.book_id)).slice(0, 5);
  if (!data || !visible.length) return null;

  return (
    <LibIuhPaper variant="outlined" sx={{ p: 2, borderColor: "primary.light", bgcolor: (t) => t.palette.mode === "dark" ? "rgba(48, 79, 254,0.05)" : "rgba(48, 79, 254,0.02)" }}>
      <LibIuhStack spacing={2}>
        <LibIuhSpacedStack direction="row" spacing={1.5}>
          <LibIuhCenteredStack direction="row" spacing={1}>
            <AutoAwesomeIcon sx={autoAwesomeIconColorSx} fontSize="small" />
            <LibIuhTypography variant="subtitle1" sx={typographySubtitle1FontWeightSx}>
              Gợi ý sách cho {data.patron_name}
            </LibIuhTypography>
            <LibIuhChip size="small" variant="outlined" label="For You" color="primary" />
          </LibIuhCenteredStack>
          {onClose && (
            <LibIuhIconButton size="small" onClick={onClose}><CloseIcon fontSize="small" /></LibIuhIconButton>
          )}
        </LibIuhSpacedStack>

        <LibIuhBox sx={boxLayoutSx}>
          {visible.map((book, idx) => (
            <RecommendationCard
              key={book.book_id || book.isbn}
              book={book}
              index={idx}
              liked={likedIds.has(book.book_id)}
              onLike={() => handleLike(book)}
              onDismiss={() => handleDismiss(book)}
            />
          ))}
        </LibIuhBox>
      </LibIuhStack>
    </LibIuhPaper>
  );
}

function RecommendationCard({
  book,
  index,
  liked,
  onLike,
  onDismiss,
}: {
  book: AIBookRecommendation;
  index: number;
  liked: boolean;
  onLike: () => void;
  onDismiss: () => void;
}) {
  const slotMeta = book.slot_type ? SLOT_LABEL[book.slot_type] : null;

  return (
    <LibIuhCard
      variant="outlined"
      sx={{
        borderRadius: 2.5,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        borderColor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.08)"
            : "rgba(10,37,64,0.08)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        animation: `${fadeInUp} 0.35s ease-out`,
        animationDelay: `${index * 0.06}s`,
        animationFillMode: "both",
        "&:hover": { borderColor: "primary.main", boxShadow: "0 2px 8px rgba(48, 79, 254,0.12)" },
      }}
    >
      <LibIuhCardContent sx={cardContentPSx}>
        <LibIuhStack spacing={1}>
          <LibIuhSpacedStack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            {slotMeta ? (
              <LibIuhChip size="small" color={slotMeta.color} variant="outlined" label={slotMeta.label} sx={{ height: 19, fontSize: 10, fontWeight: 700 }} />
            ) : <span />}
            <LibIuhStack direction="row" spacing={0.25}>
              <LibIuhIconButton size="small" aria-label="Quan tâm" color={liked ? "error" : "default"} onClick={onLike}>
                {liked ? <FavoriteIcon sx={{ fontSize: 15 }} /> : <FavoriteBorderIcon sx={{ fontSize: 15 }} />}
              </LibIuhIconButton>
              <LibIuhIconButton size="small" aria-label="Không quan tâm" onClick={onDismiss}>
                <CloseIcon sx={{ fontSize: 15 }} />
              </LibIuhIconButton>
            </LibIuhStack>
          </LibIuhSpacedStack>
          <LibIuhBox sx={boxLayoutSx2}>
            {book.cover_url ? (
              <LibIuhBox
                component="img"
                src={book.cover_url}
                alt={book.title}
                sx={boxWidthHeightSx}
              />
            ) : (
              <LibIuhAvatar
                variant="rounded"
                sx={avatarRoundedWidthHeightSx}
              >
                <BookIcon fontSize="small" />
              </LibIuhAvatar>
            )}
            <LibIuhFlexibleBox>
              <LibIuhTypography variant="body2" sx={typographyBody2FontWeightLineHeightSx} noWrap>{book.title}</LibIuhTypography>
              <LibIuhTypography variant="caption" color="text.secondary" noWrap>{book.author}</LibIuhTypography>
              {book.category && (
                <LibIuhChip size="small" label={book.category} sx={chipMtHeightSx} />
              )}
            </LibIuhFlexibleBox>
          </LibIuhBox>
          <LibIuhCenteredStack direction="row" spacing={0.5}>
            <LightbulbIcon sx={lightbulbIconFontSizeColorSx} />
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionLineHeightSx}>{book.reason}</LibIuhTypography>
          </LibIuhCenteredStack>
          <LibIuhInlineRow>
            <LibIuhLinearProgress
              variant="determinate"
              value={book.relevance_score}
              color={book.relevance_score >= 70 ? "success" : book.relevance_score >= 40 ? "warning" : "primary"}
              sx={linearProgressDeterminateFlexHeightSx}
            />
            <LibIuhTypography variant="caption" color="text.secondary" sx={typographyCaptionFlexShrinkFontWeightSx}>
              {book.relevance_score}%
            </LibIuhTypography>
          </LibIuhInlineRow>
        </LibIuhStack>
      </LibIuhCardContent>
    </LibIuhCard>
  );
}
