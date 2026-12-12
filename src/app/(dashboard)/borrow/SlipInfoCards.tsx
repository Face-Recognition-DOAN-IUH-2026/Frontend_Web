"use client";

import type { PatronPublic } from "@/interface/Ipatrons";
import type { BorrowRecord } from "@/interface/Iborrow";
import LibIuhObjectInfo, { LibIuhObjectInfoValue } from "@/shared/LibIuhObjectInfo";
import { LibIuhBox, LibIuhIconButton, LibIuhStack, LibIuhTypography } from "@/shared/primitives";

const icons = {
  info: "bf22ed722cf8bce8.svg",
  className: "2a50c9556f37c6a8.svg",
  person: "080f782c4a1fcb69.svg",
  studentCodeFrame: "5f50188c0929eb55.svg",
  studentCodeMark: "e3e92ef0564020a3.svg",
  email: "729368d1661768df.svg",
  phone: "bfdc20ce19770817.svg",
  book: "b8651c7257faa2d0.svg",
  category: "960ee97e44b395dd.svg",
  remove: "6db8e15ed83c5e68.svg",
  history: "63ad02827b43273f.svg",
  copy: "bcc1e62327691e70.svg",
  quickPerson: "ebf1e162e2b48ee6.svg",
  quickAdd: "284e8c90058db2cb.svg",
} as const;

export function SlipIcon({ name }: { name: keyof typeof icons }) {
  return <img src={"/figma/borrow-slips/" + icons[name]} alt="" />;
}

export function SlipPatronInfo({ patron }: { patron: PatronPublic }) {
  return (
    <LibIuhObjectInfo title="Thông tin sinh viên" accessory={<SlipIcon name="info" />} roomy
      rows={[{ id: patron.id, content: (
        <LibIuhBox sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" }, gap: 1.5 }}>
          <LibIuhStack spacing={1}>
            <LibIuhObjectInfoValue label="Mã sinh viên" value={patron.student_code || patron.studentCode} icon={
              <LibIuhBox sx={{ position: "relative", width: 20, height: 20, flexShrink: 0, "& img + img": { position: "absolute", top: 2.5, left: 2.5 } }}>
                <SlipIcon name="studentCodeFrame" /><SlipIcon name="studentCodeMark" />
              </LibIuhBox>
            } />
            <LibIuhObjectInfoValue label="Tên sinh viên" value={patron.full_name || patron.fullName} icon={<SlipIcon name="person" />} />
            <LibIuhObjectInfoValue label="Tên lớp" value={patron.class_name || patron.className} icon={<SlipIcon name="className" />} />
          </LibIuhStack>
          <LibIuhStack spacing={1}>
            <LibIuhObjectInfoValue label="Email" value={patron.email} icon={<SlipIcon name="email" />} />
            <LibIuhObjectInfoValue label="Điện thoại" value={patron.phone} icon={<SlipIcon name="phone" />} />
          </LibIuhStack>
        </LibIuhBox>
      ) }]} />
  );
}

export function SlipBooksInfo({ records, slipCode, dateRange, onRemove }: {
  records: BorrowRecord[];
  slipCode?: string;
  dateRange?: string;
  onRemove?: (id: string) => void;
}) {
  return (
    <LibIuhObjectInfo title={slipCode ? "Phiếu " + slipCode : "Thông tin sách mượn"}
      accessory={slipCode ? <SlipIcon name="info" /> : dateRange && <LibIuhTypography sx={{ fontWeight: 600 }}>{dateRange}</LibIuhTypography>}
      rows={records.map(record => ({
        id: record.id,
        content: (
          <LibIuhStack spacing={1}>
            <LibIuhObjectInfoValue label="Tên sách" value={record.book?.title} icon={<SlipIcon name="book" />} />
            <LibIuhBox sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" }, gap: 1 }}>
              <LibIuhObjectInfoValue label="Tác giả" value={record.book?.author} icon={<SlipIcon name="person" />} />
              <LibIuhObjectInfoValue label="Thể loại" value={record.book?.categories} icon={<SlipIcon name="category" />} />
            </LibIuhBox>
          </LibIuhStack>
        ),
        action: onRemove && (
          <LibIuhIconButton aria-label={"Bỏ sách " + (record.book?.title || record.id)}
            onClick={() => onRemove(record.id)}
            sx={{ width: 36, height: 36, bgcolor: "error.light" }}>
            <SlipIcon name="remove" />
          </LibIuhIconButton>
        ),
      }))} />
  );
}
