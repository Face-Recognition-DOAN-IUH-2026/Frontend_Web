import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LibIuhPersonDetail from "@/shared/LibIuhPersonDetail";
import api from "@/lib/api-client";
let mockCanRead = true;
jest.mock("@/lib/permission-context", () => ({ usePermission: () => ({ can: () => mockCanRead, canAccessPage: () => mockCanRead }) }));
jest.mock("@/shared/LibIuhAvatarUser", () => ({ __esModule: true, default: () => <div>Ảnh đại diện</div> }));
jest.mock("@/lib/api-client", () => ({ __esModule: true, default: { lookupPatron: jest.fn(), searchPatrons: jest.fn(), getBorrowHistory: jest.fn(), getAccessLogs: jest.fn() }, getErrorMessage: (error: Error) => error.message }));
const user = { id: "account-1", email: "an@example.test", full_name: "Nguyễn An", role: "patron", student_code: "SV001" };
const record = { id: "record-1", patron_id: "patron-42", slip_id: "slip-1", book_id: "book-1", book: { title: "Sách đang mượn" }, borrow_at: "2026-01-01", due_at: "2099-01-01", return_at: null, status: "borrowed" };
beforeEach(() => {
  jest.clearAllMocks(); mockCanRead = true;
  (api.lookupPatron as jest.Mock).mockResolvedValue({ exists: true, patron: { id: "patron-42", student_code: "SV001" } });
  (api.searchPatrons as jest.Mock).mockResolvedValue({ items: [], total: 0 });
  (api.getBorrowHistory as jest.Mock).mockResolvedValue([record]);
  (api.getAccessLogs as jest.Mock).mockResolvedValue({ items: [{ id: "log-1", camera_id: "Cổng A", access_time: "2026-01-01", access_type: "entry", status: "granted", verify_method: "face" }], total: 21 });
});
test("shows four tabs and lazily resolves the linked patron before fetching slips", async () => {
  render(<LibIuhPersonDetail user={user} />);
  expect(screen.getAllByRole("tab")).toHaveLength(4);
  expect(api.lookupPatron).not.toHaveBeenCalled(); expect(api.getBorrowHistory).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("tab", { name: "Phiếu mượn" }));
  await screen.findByText("slip-1");
  expect(api.getBorrowHistory).toHaveBeenCalledWith({ patronId: "patron-42" });
  expect(api.getBorrowHistory).not.toHaveBeenCalledWith({ patronId: user.id });
  fireEvent.click(screen.getByRole("button", { name: "Thao tác slip-1" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Xem chi tiết" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("Sách đang mượn");
});
test("access history paginates using the linked patron ID", async () => {
  render(<LibIuhPersonDetail user={user} />);
  fireEvent.click(screen.getByRole("tab", { name: "Lịch sử ra vào" }));
  await screen.findByText("Cổng A");
  expect(api.getAccessLogs).toHaveBeenLastCalledWith({ patronId: "patron-42", skip: 0, limit: 20 });
  fireEvent.click(screen.getByRole("button", { name: /next page/i }));
  await waitFor(() => expect(api.getAccessLogs).toHaveBeenLastCalledWith({ patronId: "patron-42", skip: 20, limit: 20 }));
});
test("shows unlinked account state without querying global borrow history", async () => {
  (api.lookupPatron as jest.Mock).mockResolvedValue({ exists: false, patron: null });
  render(<LibIuhPersonDetail user={user} />);
  fireEvent.click(screen.getByRole("tab", { name: "Lịch sử mượn" }));
  await screen.findByText(/Tài khoản chưa liên kết/);
  expect(api.getBorrowHistory).not.toHaveBeenCalled(); expect(api.getAccessLogs).not.toHaveBeenCalled();
});
test("shows a retryable error instead of treating failed requests as empty history", async () => {
  (api.getBorrowHistory as jest.Mock).mockRejectedValueOnce(new Error("Kết nối thất bại"));
  render(<LibIuhPersonDetail user={user} />);
  fireEvent.click(screen.getByRole("tab", { name: "Lịch sử mượn" }));
  await screen.findByText("Kết nối thất bại");
  fireEvent.click(screen.getByRole("button", { name: "Thử lại" }));
  await screen.findByText("Sách đang mượn");
});
test("never fetches activity when the viewer lacks permission", async () => {
  mockCanRead = false;
  render(<LibIuhPersonDetail user={user} />);
  fireEvent.click(screen.getByRole("tab", { name: "Phiếu mượn" }));
  expect(screen.getByText(/không có quyền/)).toBeInTheDocument();
  expect(api.lookupPatron).not.toHaveBeenCalled(); expect(api.getBorrowHistory).not.toHaveBeenCalled();
});
