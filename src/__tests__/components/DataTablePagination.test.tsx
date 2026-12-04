// Regression coverage for the real MUI pagination controls and callback contract.
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DataTable from "@/shared/LibIuhDataTable";

const COLUMNS = [{ key: "name", label: "Tên" }];

function makeRows(n: number) {
  return Array.from({ length: n }, (_, i) => ({ id: `u-${i}`, name: `SV ${i + 1}` }));
}

function renderTable(handlers: { onPageChange?: jest.Mock; onRowsPerPageChange?: jest.Mock }) {
  return render(
    <DataTable
      columns={COLUMNS}
      rows={makeRows(25)}
      getRowId={(r) => r.id}
      page={0}
      rowsPerPage={10}
      totalCount={25}
      onPageChange={handlers.onPageChange}
      onRowsPerPageChange={handlers.onRowsPerPageChange}
    />
  );
}

describe("DataTable pagination (regression)", () => {
  it("chuyển sang trang 2 chỉ gọi onPageChange(1), không gọi onRowsPerPageChange", () => {
    const onPageChange = jest.fn();
    const onRowsPerPageChange = jest.fn();
    renderTable({ onPageChange, onRowsPerPageChange });

    fireEvent.click(screen.getByRole("button", { name: /next page/i }));

    expect(onPageChange).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(1);
    expect(onRowsPerPageChange).not.toHaveBeenCalled();
  });

  it("đổi pageSize chỉ gọi onRowsPerPageChange đúng 1 lần với size mới", () => {
    const onPageChange = jest.fn();
    const onRowsPerPageChange = jest.fn();
    renderTable({ onPageChange, onRowsPerPageChange });

    fireEvent.mouseDown(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: /^20$/ }));

    expect(onRowsPerPageChange).toHaveBeenCalledTimes(1);
    expect(onRowsPerPageChange).toHaveBeenCalledWith(20);
    expect(onPageChange).not.toHaveBeenCalled();
  });
});

describe("DataTable MUI interactions", () => {
  const rows = [{ id: "b", name: "Binh", status: "inactive" }, { id: "a", name: "An", status: "active" }];
  it("sorts visible rows in both directions without changing source records", () => {
    render(<DataTable columns={[{ key: "name", label: "Name", sortable: true }]} rows={rows} />);
    const sort = screen.getByRole("button", { name: "Name" });
    fireEvent.click(sort);
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("An");
    fireEvent.click(sort);
    expect(screen.getAllByRole("row")[1]).toHaveTextContent("Binh");
    expect(rows[0].id).toBe("b");
  });
  it("keeps column filters working through the shared MUI select", () => {
    render(<DataTable columns={[
      { key: "name", label: "Name" },
      { key: "status", label: "Status", filterOptions: [{ text: "Active", value: "active" }] },
    ]} rows={rows} />);
    fireEvent.mouseDown(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: "Active" }));
    expect(screen.getByText("An")).toBeInTheDocument();
    expect(screen.queryByText("Binh")).not.toBeInTheDocument();
  });
  it("passes the original record to row actions", () => {
    const onRowClick = jest.fn();
    render(<DataTable columns={[{ key: "name", label: "Name" }]} rows={rows} onRowClick={onRowClick} />);
    fireEvent.click(screen.getByText("Binh"));
    expect(onRowClick).toHaveBeenCalledWith(rows[0]);
  });
});
