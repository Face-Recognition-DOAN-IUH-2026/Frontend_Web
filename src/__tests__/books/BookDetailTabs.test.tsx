import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import BookDetailPage from "@/app/(dashboard)/books/[id]/page";
import api from "@/lib/api-client";

jest.mock("next/navigation", () => ({ useParams: () => ({ id: "book-1" }), useRouter: () => ({ push: jest.fn() }), usePathname: () => "/books/book-1", useSearchParams: () => new URLSearchParams() }));
jest.mock("next/dynamic", () => ({ __esModule: true, default: () => () => null }));
jest.mock("@/lib/auth-context", () => ({ useAuth: () => ({ user: { id: "staff-1", role: "staff" }, isAuthenticated: true, isLoading: false }) }));
jest.mock("@/lib/api-client", () => ({ __esModule: true, default: { getBookById: jest.fn(), getBookCopies: jest.fn(), createBookCopy: jest.fn(), updateBookCopy: jest.fn(), deleteBookCopy: jest.fn() }, getErrorMessage: (error: Error) => error.message }));
const book = { id: "book-1", isbn: "9780132350884", isbn13: "9780132350884", isbn10: "0132350882", title: "Clean Code", author: "Robert Martin", language: "vi", price: 150000, total_copies: 7, available_copies: 0, is_available: true, description: "Mô tả sách", publisher: "NXB", categories: "Tin học", page_count: 400 };
const copy = { id: "copy-1", book_id: "book-1", barcode: "COPY001", condition: "new", status: "available", is_available: true, imported_at: "2026-01-01" };
beforeEach(() => { jest.clearAllMocks(); (api.getBookById as jest.Mock).mockResolvedValue(book); (api.getBookCopies as jest.Mock).mockResolvedValue([copy]); });

test("book detail breadcrumb matches the header title and keeps its parent links", async () => {
  render(<BookDetailPage />);
  const breadcrumb = within(await screen.findByRole("navigation", { name: "breadcrumb" }));
  expect(breadcrumb.getByRole("link", { name: "Bảng điều khiển" })).toHaveAttribute("href", "/dashboard");
  expect(breadcrumb.getByRole("link", { name: "Danh sách đầu sách" })).toHaveAttribute("href", "/books");
  const title = screen.getByRole("heading", { name: "Chi tiết đầu sách" });
  expect(breadcrumb.getByText(title.textContent!)).toHaveAttribute("aria-current", "page");
  expect(breadcrumb.queryByText(book.id)).not.toBeInTheDocument();
});

test("general tab contains all book metadata as Quick info and no copies table", async () => {
  render(<BookDetailPage />);
  await screen.findByRole("heading", { name: "Thông tin chung" });
  expect(screen.getAllByRole("tab")).toHaveLength(2);
  const panel = screen.getByRole("tabpanel", { name: "Thông tin chung" });
  const expected: Record<string, string> = { "ISBN-10": "0132350882", "ISBN-13": "9780132350884", "Ngôn ngữ": "vi", "Giá bìa": "150.000 đ", "Tổng sách": "7", "Sách sẵn sàng": "0", "Đang mượn": "7" };
  for (const [label, value] of Object.entries(expected)) {
    const field = within(panel).getByText(label).closest('[data-component="quick-info"]');
    expect(field).not.toBeNull(); expect(field).toHaveTextContent(value);
  }
  expect(within(panel).queryByRole("table")).not.toBeInTheDocument();
  expect(within(panel).queryByText("COPY001")).not.toBeInTheDocument();
});

test("copies tab shows the real table and keeps its edit handler", async () => {
  render(<BookDetailPage />);
  await screen.findByRole("heading", { name: "Thông tin chung" });
  fireEvent.click(screen.getByRole("tab", { name: "Danh sách bản sao" }));
  const panel = screen.getByRole("tabpanel", { name: "Danh sách bản sao" });
  expect(within(panel).getByRole("table")).toBeInTheDocument();
  expect(within(panel).getByText("COPY001")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Thao tác bản sao COPY001" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Chỉnh sửa thông tin" }));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(api.updateBookCopy).not.toHaveBeenCalled();
});

test("adding a copy refreshes both the copies and the general information", async () => {
  (api.createBookCopy as jest.Mock).mockResolvedValue({ ...copy, id: "copy-2" });
  render(<BookDetailPage />);
  await screen.findByRole("heading", { name: "Thông tin chung" });
  fireEvent.click(screen.getByRole("tab", { name: "Danh sách bản sao" }));
  fireEvent.click(screen.getByRole("button", { name: "Thêm bản sao" }));
  fireEvent.click(screen.getByRole("button", { name: "Thêm mới bản sao" }));
  await waitFor(() => expect(api.createBookCopy).toHaveBeenCalled());
  await waitFor(() => expect(api.getBookCopies).toHaveBeenCalledTimes(2));
  expect(api.getBookById).toHaveBeenCalledTimes(2);
});
