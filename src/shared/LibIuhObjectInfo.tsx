"use client";

import type { ReactNode } from "react";
import { LIB_IUH_COLORS as C } from "@/constants/colors";
import { LibIuhBox, LibIuhDivider, LibIuhStack, LibIuhTypography } from "./primitives";

interface ObjectInfoRow {
  id: string;
  content: ReactNode;
  action?: ReactNode;
}

export default function LibIuhObjectInfo({
  title, accessory, rows, roomy = false,
}: {
  title: string;
  accessory?: ReactNode;
  rows: ObjectInfoRow[];
  roomy?: boolean;
}) {
  return (
    <LibIuhBox component="section" aria-label={title} sx={{
      borderRadius: "4px", overflow: "hidden", bgcolor: "background.paper", minWidth: 0,
    }}>
      <LibIuhStack direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between", gap: 1, minHeight: 48, pl: 2.5, pr: 2, py: 1.5, bgcolor: C.primary, color: C.white }}>
        <LibIuhTypography component="h3" sx={{ fontWeight: 600 }}>{title}</LibIuhTypography>
        {accessory}
      </LibIuhStack>
      <LibIuhStack spacing={1.5} divider={<LibIuhDivider />} sx={{
        px: roomy ? 2.5 : 2, py: 1.5, border: 1, borderTop: 0, borderColor: "divider",
        borderBottomLeftRadius: "4px", borderBottomRightRadius: "4px",
      }}>
        {rows.map(row => (
          <LibIuhStack key={row.id} direction="row" sx={{ gap: 1.5, alignItems: "center" }}>
            <LibIuhBox sx={{ flex: 1, minWidth: 0 }}>{row.content}</LibIuhBox>
            {row.action}
          </LibIuhStack>
        ))}
      </LibIuhStack>
    </LibIuhBox>
  );
}

export function LibIuhObjectInfoValue({ icon, label, value }: {
  icon: ReactNode;
  label: string;
  value?: string | null;
}) {
  return (
    <LibIuhStack direction="row" spacing={1} sx={{ alignItems: "center", minWidth: 0, "& img": { flexShrink: 0 } }}>
      {icon}
      <LibIuhTypography noWrap sx={{ fontWeight: 500 }} title={label + ": " + (value || "Chưa cập nhật")}>
        {value || "Chưa cập nhật"}
      </LibIuhTypography>
    </LibIuhStack>
  );
}
