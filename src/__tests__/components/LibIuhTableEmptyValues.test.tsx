import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableHead, LibIuhTableRow, LibIuhCheckbox, LibIuhTypography } from "@/shared/primitives";
import LibIuhDataTable from "@/shared/LibIuhDataTable";

test("native table cells show missing values consistently without changing zeroes or controls", () => {
  const action = jest.fn();
  render(<LibIuhTable><LibIuhTableHead><LibIuhTableRow><LibIuhTableCell /><LibIuhTableCell>Giá trị</LibIuhTableCell></LibIuhTableRow></LibIuhTableHead>
    <LibIuhTableBody><LibIuhTableRow>
      <LibIuhTableCell>{null}</LibIuhTableCell><LibIuhTableCell>—</LibIuhTableCell><LibIuhTableCell>{0}</LibIuhTableCell>
      <LibIuhTableCell><LibIuhTypography>{undefined}</LibIuhTypography></LibIuhTableCell>
      <LibIuhTableCell><button onClick={action}>Chi tiết</button></LibIuhTableCell>
      <LibIuhTableCell padding="checkbox"><LibIuhCheckbox slotProps={{ input: { "aria-label": "Chọn dòng" } }} /></LibIuhTableCell>
    </LibIuhTableRow></LibIuhTableBody></LibIuhTable>);
  expect(screen.getAllByText("Chưa cập nhật")).toHaveLength(3);
  expect(screen.getByText("0")).toBeInTheDocument();
  expect(screen.getAllByRole("columnheader")[0]).toBeEmptyDOMElement();
  fireEvent.click(screen.getByRole("button", { name: "Chi tiết" }));expect(action).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("checkbox", { name: "Chọn dòng" })).toBeInTheDocument();
});

test("shared DataTable handles blank strings, custom placeholder renders and valid zeroes", () => {
  render(<LibIuhDataTable columns={[
    { key: "name", label: "Tên" }, { key: "phone", label: "Điện thoại" },
    { key: "note", label: "Ghi chú", render: () => <span>-</span> }, { key: "count", label: "Số lượng" },
  ]} rows={[{ id: "a", name: "An", phone: "", note: null, count: 0 }]} />);
  const row = screen.getByText("An").closest("tr")!;
  expect(within(row).getAllByText("Chưa cập nhật")).toHaveLength(2);
  expect(within(row).getByText("0")).toBeInTheDocument();
});

test("normalizes empty fragments while leaving an intentionally blank action cell alone", () => {
  render(<LibIuhTable><LibIuhTableBody><LibIuhTableRow><LibIuhTableCell><></></LibIuhTableCell><LibIuhTableCell data-column-role="actions">{null}</LibIuhTableCell></LibIuhTableRow></LibIuhTableBody></LibIuhTable>);
  expect(screen.getAllByText("Chưa cập nhật")).toHaveLength(1);
  expect(screen.getAllByRole("cell")[1]).toBeEmptyDOMElement();
});
