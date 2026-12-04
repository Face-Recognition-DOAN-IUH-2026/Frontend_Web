"use client";
import type { ReactNode } from "react";
import { styled } from "@mui/material/styles";
const LibIuhDetailSectionRoot = styled("div")({ display: "flex", flexDirection: "column", minWidth: 0, marginBottom: 20 });
const LibIuhDetailSectionHeadingRow = styled("div")({ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, width: "100%", minWidth: 0 });
const LibIuhDetailSectionActions = styled("div")({ flexShrink: 0 });
const LibIuhDetailSectionHeading = styled("h2")(({ theme }) => ({ fontSize: 20, fontWeight: 600, lineHeight: "30px", margin: 0, color: theme.palette.text.primary }));
const LibIuhDetailSectionIdentity = styled("div")({ display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "flex-start", gap: 4, minWidth: 0 });
const LibIuhDetailSectionTitle = styled("div")(({ theme }) => ({ fontSize: 16, fontWeight: 400, lineHeight: "24px", color: theme.palette.text.primary, overflowWrap: "anywhere" }));
const LibIuhDetailSectionSubtitle = styled("div")(({ theme }) => ({ fontSize: 14, fontWeight: 400, lineHeight: "21px", color: theme.palette.text.secondary, overflowWrap: "anywhere" }));
export default function 
LibIuhDetailSectionHeader({ heading, title, subtitle, actions }: { heading?: string; title?: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
 return <LibIuhDetailSectionRoot data-component="detail-section-header"><LibIuhDetailSectionHeadingRow><LibIuhDetailSectionHeading>{heading}</LibIuhDetailSectionHeading>{actions && <LibIuhDetailSectionActions>{actions}</LibIuhDetailSectionActions>}</LibIuhDetailSectionHeadingRow>
    <LibIuhDetailSectionIdentity data-component="detail-identity"><LibIuhDetailSectionTitle>{title}</LibIuhDetailSectionTitle>
      {subtitle && <LibIuhDetailSectionSubtitle>{subtitle}</LibIuhDetailSectionSubtitle>}
    </LibIuhDetailSectionIdentity>
  </LibIuhDetailSectionRoot>;
}