import { act, fireEvent, render, screen, within } from "@testing-library/react";
import BookCopyBorrowHistory from "@/app/(dashboard)/books/[id]/BookCopyBorrowHistory";
import type { BookCopyBorrowHistoryResponse } from "@/interface/Ibooks";
import api from "@/lib/api-client";

jest.mock("@/lib/api-client", () => ({
  __esModule: true,
  default: { getBookCopyBorrowHistory: jest.fn() },
  getErrorMessage: jest.fn(),
}));

const fetchHistory = jest.mocked(api.getBookCopyBorrowHistory);

function history(barcode: string, patron: string): BookCopyBorrowHistoryResponse {
  return {
    total: 1,
    items: [{
      id: barcode,
      barcode,
      patron_name: patron,
      slip_id: "PM-" + barcode,
      borrow_at: "2026-12-01T08:00:00+07:00",
      due_at: "2026-12-08T08:00:00+07:00",
      return_at: "2026-12-03T08:00:00+07:00",
      status: "returned",
      return_condition: "minor_damage",
    }],
  };
}

it("shows only loans from the selected copy even when the previous request resolves last", async () => {
  let completeFirst!: (result: BookCopyBorrowHistoryResponse) => void;
  fetchHistory.mockImplementationOnce(() => new Promise(resolve => { completeFirst = resolve; }))
    .mockResolvedValueOnce(history("BAR-02", "Nguyễn Thị An"));

  render(<BookCopyBorrowHistory bookId="book-1" copies={[
    { id: "copy-1", book_id: "book-1", barcode: "BAR-01", is_available: true, shelf_location: null },
    { id: "copy-2", book_id: "book-1", barcode: "BAR-02", is_available: true, shelf_location: null },
  ]} loading={false} error={null} onRetry={jest.fn()} />);

  expect(fetchHistory).toHaveBeenNthCalledWith(1, "book-1", "copy-1",
    expect.objectContaining({ skip: 0, limit: 10 }));
  fireEvent.mouseDown(screen.getByRole("combobox", { name: "Mã vạch bản sao" }));
  fireEvent.click(within(screen.getByRole("listbox")).getByRole("option", { name: "BAR-02" }));

  await screen.findByText("Nguyễn Thị An");
  expect(screen.getByText("PM-BAR-02")).toBeInTheDocument();
  expect(screen.getByText("Hư nhẹ")).toBeInTheDocument();
  expect(fetchHistory).toHaveBeenNthCalledWith(2, "book-1", "copy-2",
    expect.objectContaining({ skip: 0, limit: 10 }));
  expect(fetchHistory.mock.calls[0][2].signal?.aborted).toBe(true);

  await act(async () => { completeFirst(history("BAR-01", "Bạn đọc của bản sao cũ")); });
  expect(screen.queryByText("Bạn đọc của bản sao cũ")).not.toBeInTheDocument();
  expect(screen.getByText("Nguyễn Thị An")).toBeInTheDocument();
});
