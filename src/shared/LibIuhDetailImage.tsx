"use client";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import { LIB_IUH_ASSETS } from "@/constants/figma-assets";
import { LIB_IUH_COLORS as C } from "@/constants/colors";

const LibIuhDetailImageRoot = styled("div")(({ theme }) => ({
  width: "100%", aspectRatio: "1 / 1", boxSizing: "border-box", border: "1px dashed " + (theme.palette.mode === "dark" ? C.darkBorder : C.imageFrameBorder),
  backgroundColor: theme.palette.mode === "dark" ? theme.palette.background.paper : C.tableHeader,
  padding: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28, overflow: "hidden",
}));
const LibIuhDetailPhoto = styled("img")({ display: "block", width: "100%", height: "100%", minHeight: 0, borderRadius: 4, objectFit: "cover", '&[data-fit="contain"]': { objectFit: "contain" } });
const LibIuhDetailImageCaption = styled("span")(({ theme }) => ({ fontSize: 12, fontWeight: 500, lineHeight: "18px", color: theme.palette.text.secondary, textAlign: "center" }));

export default function LibIuhDetailImage({ src, alt, fit = "cover" }: { src?: string | null; alt: string; fit?: "cover" | "contain" }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasImage = !!src && failedSrc !== src;
  return <LibIuhDetailImageRoot data-component="detail-image" data-has-image={hasImage}>
    {hasImage ? <LibIuhDetailPhoto src={src!} alt={alt} data-fit={fit} loading="lazy" decoding="async" onError={() => setFailedSrc(src!)} /> : <>
      <img src={LIB_IUH_ASSETS.detailImagePlaceholder} alt="Chưa có ảnh" loading="lazy" decoding="async" />
      <LibIuhDetailImageCaption>Chưa có ảnh</LibIuhDetailImageCaption>
    </>}
  </LibIuhDetailImageRoot>;
}
