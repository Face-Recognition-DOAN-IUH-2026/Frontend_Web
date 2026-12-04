import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LibIuhDataTable from "@/shared/LibIuhDataTable";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import { collectTablePages } from "@/lib/table-collections";

test("more actions keep row navigation separate and invoke the selected record once", async () => {
  const navigate = jest.fn(); const edit = jest.fn(); const remove = jest.fn();
  const record = { id: "reader-1", full_name: "Nguyễn An" };
  render(<LibIuhDataTable columns={[{ key: "full_name", label: "Họ tên" }]} rows={[record]} onRowClick={navigate}
    rowActions={row => [
      { key: "edit", label: "Chỉnh sửa", onClick: () => edit(row) },
      { key: "delete", label: "Xóa", disabled: true, onClick: remove },
      { key: "hidden", label: "Ẩn", hidden: true, onClick: remove },
    ]} />);
  fireEvent.click(screen.getByRole("button", { name: "Thao tác Nguyễn An" }));
  expect(navigate).not.toHaveBeenCalled();
  expect(screen.queryByRole("menuitem", { name: "Ẩn" })).not.toBeInTheDocument();
  expect(screen.getByRole("menuitem", { name: "Xóa" })).toHaveAttribute("aria-disabled", "true");
  fireEvent.click(screen.getByRole("menuitem", { name: "Chỉnh sửa" }));
  expect(edit).toHaveBeenCalledTimes(1); expect(edit).toHaveBeenCalledWith(record);
  expect(navigate).not.toHaveBeenCalled(); expect(remove).not.toHaveBeenCalled();
  await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
});

test("filter tabs update the actual visible collection", () => {
  function Example() {
    const [value, setValue] = React.useState("all");
    const rows = [{ id: "a", name: "An", active: true }, { id: "b", name: "Bình", active: false }];
    return <><LibIuhFilterTabs value={value} onChange={setValue} options={[{ value: "all", label: "Tất cả", count: 2 }, { value: "active", label: "Hoạt động", count: 1 }]} />
      <LibIuhDataTable columns={[{ key: "name", label: "Tên" }]} rows={rows.filter(row => value === "all" || row.active)} /></>;
  }
  render(<Example />); fireEvent.click(screen.getByRole("tab", { name: /Hoạt động/ }));
  expect(screen.getByText("An")).toBeInTheDocument(); expect(screen.queryByText("Bình")).not.toBeInTheDocument();
});

test("collects all server pages before applying filters and preserves the first aggregate response", async () => {
  const fetchPage = jest.fn().mockResolvedValueOnce({ items: [{ id: "a", available: 1 }], total: 3, aggregateStats: { total: 20 } })
    .mockResolvedValueOnce({ items: [{ id: "b", available: 0 }, { id: "c", available: 0 }], total: 3 });
  const result = await collectTablePages<{ items: { id: string; available: number }[]; total: number; aggregateStats?: { total: number } }>(fetchPage);
  expect(fetchPage).toHaveBeenNthCalledWith(2, 1, 100);
  expect(result.items.filter(row => row.available === 0)).toHaveLength(2);
  expect(result.first.aggregateStats).toEqual({ total: 20 });
});

test("reports incomplete page responses instead of presenting partial counts", async () => {
  const fetchPage = jest.fn().mockResolvedValue({ items: [{ id: "a" }], total: 2 });
  await expect(collectTablePages(fetchPage)).rejects.toThrow();
});
