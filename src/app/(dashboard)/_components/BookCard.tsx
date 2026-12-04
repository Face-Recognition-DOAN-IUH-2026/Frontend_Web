"use client";


import { LibIuhCard, LibIuhCardContent, LibIuhTypography, LibIuhBox, LibIuhChip, LibIuhDivider } from "@/shared/primitives";
import { styled } from "@mui/material/styles";
import { CardMedia } from "@mui/material";
import { motion } from "framer-motion";
import { SPRINGS } from "@/lib/motion";

const LibIuhAnimatedBookCard = styled(motion.div)({ willChange: "transform" });

const LibIuhBookCardSurface = styled(LibIuhCard)(({ theme }) =>
  theme.unstable_sx({
    maxWidth: 360,
    border: "1px solid",
    borderColor: "divider",
    overflow: "hidden",
    my: 1,
    transition: "box-shadow 280ms cubic-bezier(0.16, 1, 0.3, 1)",
    "&:hover": {
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
    },
  }),
);

const LibIuhBookCover = styled(CardMedia)(({ theme }) =>
  theme.unstable_sx({ objectFit: "contain", bgcolor: "grey.100", p: 1 }),
) as typeof CardMedia;

const LibIuhBookCardContent = styled(LibIuhCardContent)(({ theme }) =>
  theme.unstable_sx({ p: 2 }),
);

const LibIuhBookTitle = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({ fontWeight: 600, mb: 0.5 }),
) as typeof LibIuhTypography;

const LibIuhBookAuthor = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({ mb: 1 }),
) as typeof LibIuhTypography;

const LibIuhBookTags = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 1 }),
);

const LibIuhBookDescriptionDivider = styled(LibIuhDivider)(({ theme }) =>
  theme.unstable_sx({ my: 1 }),
);

const LibIuhBookDescription = styled(LibIuhTypography)(({ theme }) =>
  theme.unstable_sx({
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    lineHeight: 1.5,
  }),
) as typeof LibIuhTypography;

const LibIuhBookMetadata = styled(LibIuhBox)(({ theme }) =>
  theme.unstable_sx({ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }),
);

export interface BookCardData {
  title: string;
  author?: string;
  isbn?: string;
  categories?: string;
  description?: string;
  cover_url?: string;
  publisher?: string;
  published_date?: string;
  page_count?: number;
  language?: string;
  source?: "database" | "google_books" | "not_found";
}

interface BookCardProps {
  data: BookCardData;
  showActions?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export default function BookCard({
  data,
  showActions = false,
  onConfirm,
  onCancel,
}: BookCardProps) {
  return (
    <LibIuhAnimatedBookCard
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={SPRINGS.gentle}
    >
      <LibIuhBookCardSurface>
        {data.cover_url && (
          <LibIuhBookCover
            component="img"
            height="200"
            image={data.cover_url}
            alt={data.title}
            onError={(e: any) => {
              e.target.style.display = "none";
            }}
          />
        )}
        <LibIuhBookCardContent>
          <LibIuhBookTitle variant="h6" component="h3">
            {data.title}
          </LibIuhBookTitle>

          {data.author && (
            <LibIuhBookAuthor variant="body2" color="text.secondary">
              Tác giả: {data.author}
            </LibIuhBookAuthor>
          )}

          <LibIuhBookTags>
            {data.isbn && (
              <LibIuhChip label={`ISBN: ${data.isbn}`} size="small" variant="outlined" />
            )}
            {data.categories && (
              <LibIuhChip label={data.categories} size="small" color="primary" variant="outlined" />
            )}
            {data.source && (
              <LibIuhChip
                label={data.source === "database" ? "Trong thư viện" : "Google Books"}
                size="small"
                color={data.source === "database" ? "success" : "info"}
              />
            )}
          </LibIuhBookTags>

          {data.description && (
            <>
              <LibIuhBookDescriptionDivider />
              <LibIuhBookDescription
                variant="body2"
                color="text.secondary"
              >
                {data.description}
              </LibIuhBookDescription>
            </>
          )}

          <LibIuhBookMetadata>
            {data.publisher && (
              <LibIuhTypography variant="caption" color="text.secondary">
                NXB: {data.publisher}
              </LibIuhTypography>
            )}
            {data.published_date && (
              <LibIuhTypography variant="caption" color="text.secondary">
                Năm: {data.published_date}
              </LibIuhTypography>
            )}
            {data.page_count && (
              <LibIuhTypography variant="caption" color="text.secondary">
                {data.page_count} trang
              </LibIuhTypography>
            )}
          </LibIuhBookMetadata>
        </LibIuhBookCardContent>
      </LibIuhBookCardSurface>
    </LibIuhAnimatedBookCard>
  );
}

export function parseBookCard(text: string): { before: string; bookData: BookCardData | null; after: string } {
  const marker = /:::book_card\s*\n([\s\S]*?)\n:::/;
  const match = text.match(marker);

  if (!match) {
    return { before: text, bookData: null, after: "" };
  }

  const idx = text.indexOf(match[0]);
  const before = text.substring(0, idx).trim();
  const after = text.substring(idx + match[0].length).trim();

  try {
    const bookData = JSON.parse(match[1]) as BookCardData;
    return { before, bookData, after };
  } catch {
    return { before: text, bookData: null, after: "" };
  }
}
