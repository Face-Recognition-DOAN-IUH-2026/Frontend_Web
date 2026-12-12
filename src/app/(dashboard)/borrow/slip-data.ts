import type { BorrowRecord } from "@/interface/Iborrow";
import type { PatronPublic } from "@/interface/Ipatrons";
import api from "@/lib/api-client";

export const slipStatuses = {
  borrowed: { label: "Chưa trả", tone: "warning" },
  returned: { label: "Đã trả", tone: "success" },
  overdue: { label: "Quá hạn", tone: "error" },
} as const;

export interface SlipSummary {
  id: string;
  patronId: string;
  borrowedAt: string;
  dueAt: string;
  records: BorrowRecord[];
  status: keyof typeof slipStatuses;
}

function sortDates(left: string, right: string) {
  return Date.parse(left) - Date.parse(right);
}

export function groupBorrowSlips(records: BorrowRecord[], now = Date.now()): SlipSummary[] {
  const groups = new Map<string, BorrowRecord[]>();
  for (const record of records) {
    if (!record.slip_id) continue;
    const group = groups.get(record.slip_id);
    if (group) group.push(record);
    else groups.set(record.slip_id, [record]);
  }
  return Array.from(groups, ([id, items]): SlipSummary => {
    const first = items[0];
    const open = items.filter(item => item.status !== "returned" && !item.return_at);
    const dueDates = items.map(item => item.due_at).filter(value => Number.isFinite(Date.parse(value))).sort(sortDates);
    return {
      id,
      patronId: first.patron_id,
      borrowedAt: items.map(item => item.borrow_at).filter(value => Number.isFinite(Date.parse(value))).sort(sortDates)[0] ?? "",
      dueAt: dueDates.at(-1) ?? "",
      records: items,
      status: open.length === 0 ? "returned"
        : open.some(item => item.status === "overdue" || Date.parse(item.due_at) < now)
          ? "overdue" : "borrowed",
    };
  }).sort((a, b) => (Date.parse(b.borrowedAt) || 0) - (Date.parse(a.borrowedAt) || 0) || a.id.localeCompare(b.id));
}

export async function loadSlipPatrons(slips: SlipSummary[]) {
  const remaining = new Set(slips.map(slip => slip.patronId));
  const patrons = new Map<string, PatronPublic>();
  const limit = 100;
  for (let skip = 0; remaining.size > 0;) {
    const { items, total } = await api.searchPatrons(undefined, undefined, skip, limit);
    for (const patron of items) {
      if (remaining.delete(patron.id)) patrons.set(patron.id, patron);
    }
    skip += items.length;
    if (!items.length || skip >= total) break;
  }
  return patrons;
}

const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric",
});

export function formatSlipDate(value: string) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? dateFormatter.format(time) : "Chưa cập nhật";
}

export function normalizeSlipSearch(value: string) {
  return value.trim().toLocaleLowerCase("vi").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}
