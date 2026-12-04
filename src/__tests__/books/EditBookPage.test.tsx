import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import BookPage from "@/app/(dashboard)/books/[id]/page";
import api from "@/lib/api-client";

const push = jest.fn();
let pathname = "/books/book-1";

jest.mock("next/navigation", () => ({
  useParams: () => ({ id: pathname === "/books/new" ? "new" : "book-1" }),
  useSearchParams: () => new URLSearchParams(pathname === "/books/new" ? "" : "mode=edit"),
  usePathname: () => pathname,
  useRouter: () => ({ push }),
}));
jest.mock("@/lib/permission-context", () => ({
  usePermission: () => ({ can: () => true, loading: false }),
}));
jest.mock("@/lib/api-client", () => ({
  __esModule: true,
  default: { getBookById: jest.fn(), updateBook: jest.fn(), updateBookQuantity: jest.fn(), searchBooks: jest.fn(), importBooksFiltered: jest.fn() },
  getErrorMessage: (error: Error) => error.message,
}));

const book = {
  id: "book-1",
  isbn: "9780132350884",
  title: "Clean Code",
  price: 150000,
  total_copies: 7,
  available_copies: 4,
  is_available: true,
};

beforeEach(() => {
  jest.clearAllMocks();
  pathname = "/books/book-1";
});

test("saves book metadata and quantity from one edit page", async () => {
  jest.mocked(api.getBookById).mockResolvedValue(book as Awaited<ReturnType<typeof api.getBookById>>);
  jest.mocked(api.updateBook).mockResolvedValue(book as Awaited<ReturnType<typeof api.updateBook>>);
  render(<BookPage />);

  fireEvent.change(await screen.findByRole("spinbutton", { name: "Giá bìa" }), {
    target: { value: "170000" },
  });
  fireEvent.change(screen.getByRole("spinbutton", { name: /Tổng sách/ }), {
    target: { value: "9" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

  await waitFor(() => expect(push).toHaveBeenCalledWith("/books/book-1"));
  expect(api.updateBook).toHaveBeenCalledWith("book-1", { price: 170000 });
  expect(api.updateBookQuantity).toHaveBeenCalledWith("book-1", 9);
});

test("creates an ISBN from the shared form without selecting an Excel file", async () => {
  pathname = "/books/new";
  jest.mocked(api.searchBooks).mockResolvedValue([]);
  jest.mocked(api.importBooksFiltered).mockResolvedValue({ success: true, total_rows: 1, imported: 1, skipped: 0, errors: 0, results: [] });
  render(<BookPage />);

  fireEvent.change(screen.getByRole("textbox", { name: "ISBN-13" }), { target: { value: "978-0132350884" } });
  fireEvent.change(screen.getByRole("textbox", { name: /Tên sách/ }), { target: { value: "Clean Code" } });
  fireEvent.click(screen.getByRole("button", { name: "Thêm đầu sách" }));

  await waitFor(() => expect(push).toHaveBeenCalledWith("/books"));
  expect(api.importBooksFiltered).toHaveBeenCalledWith([expect.objectContaining({ isbn: "9780132350884", title: "Clean Code", quantity: 1 })]);
  expect(api.getBookById).not.toHaveBeenCalled();
});

test("keeps an existing ISBN from being submitted as a new book", async () => {
  pathname = "/books/new";
  jest.mocked(api.searchBooks).mockResolvedValue([book as Awaited<ReturnType<typeof api.getBookById>>]);
  render(<BookPage />);

  fireEvent.change(screen.getByRole("textbox", { name: "ISBN-13" }), { target: { value: book.isbn } });
  fireEvent.change(screen.getByRole("textbox", { name: /Tên sách/ }), { target: { value: book.title } });
  fireEvent.click(screen.getByRole("button", { name: "Thêm đầu sách" }));

  expect(await screen.findByText("ISBN này đã có trong danh sách đầu sách.")).toBeInTheDocument();
  expect(api.importBooksFiltered).not.toHaveBeenCalled();
});
