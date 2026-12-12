import type { BorrowRecord } from "@/interface/Iborrow";
import { groupBorrowSlips, normalizeSlipSearch } from "@/app/(dashboard)/borrow/slip-data";

jest.mock("@/lib/api-client", () => ({ __esModule: true, default: {} }));

const now = Date.parse("2026-12-12T10:00:00+07:00");
const record: BorrowRecord = {
  id: "copy-loan-1",
  slip_id: "PM-001",
  patron_id: "patron-1",
  book_id: "book-1",
  copy_id: "copy-1",
  shelf_location: null,
  borrow_at: "2026-12-01T10:00:00+07:00",
  due_at: "2026-12-11T10:00:00+07:00",
  return_at: null,
  status: "borrowed",
};

describe("borrow slip summaries", () => {
  it("groups copies only by their actual slip and keeps a partially returned slip overdue", () => {
    const slips = groupBorrowSlips([
      record,
      { ...record, id: "copy-loan-2", status: "returned", return_at: "2026-12-11T10:00:00+07:00" },
      { ...record, id: "copy-loan-3", slip_id: "PM-002", due_at: "2026-12-13T10:00:00+07:00" },
      { ...record, id: "legacy-loan", slip_id: null },
    ], now);

    expect(slips.map(slip => [slip.id, slip.status, slip.records.length])).toEqual([
      ["PM-001", "overdue", 2],
      ["PM-002", "borrowed", 1],
    ]);
  });

  it("marks a slip returned even if every included book is past due", () => {
    expect(groupBorrowSlips([{ ...record, status: "returned" }], now)[0].status).toBe("returned");
  });

  it("matches borrower names without Vietnamese accents", () => {
    expect(normalizeSlipSearch("  Đỗ Nguyễn  ")).toBe("do nguyen");
  });
});
