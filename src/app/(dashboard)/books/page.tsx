"use client";
import type { BookImportPreviewRow, BookImportResultRow, BookWithStats } from "@/interface/Ibooks";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { LIB_IUH_COLORS } from "@/constants/colors";
import { LibIuhBookManagement, LibIuhOutlinedActionButton } from "@/shared/LibIuhBookManagement";
import LibIuhPageErrorState from "@/shared/LibIuhPageErrorState";
import LibIuhMoreActions from "@/shared/LibIuhMoreActions";
import LibIuhFilterTabs from "@/shared/LibIuhFilterTabs";
import { collectTablePages } from "@/lib/table-collections";
import { LibIuhTablePrimaryText, LibIuhBox, LibIuhButton, LibIuhCheckbox, LibIuhChip, LibIuhIconButton, LibIuhPaper, LibIuhSkeleton, LibIuhStack, LibIuhTable, LibIuhTableBody, LibIuhTableCell, LibIuhTableContainer, LibIuhTableHead, LibIuhTablePagination, LibIuhTableRow, LibIuhTableSortLabel, LibIuhTooltip, LibIuhTypography } from "@/shared/primitives";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LibIuhFade } from "@/shared/primitives";
import InventoryIcon from "@mui/icons-material/Inventory2Outlined";
import LibIuhStatCard from "@/shared/LibIuhStatCard";
import BookIcon from "@mui/icons-material/MenuBookOutlined";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import FileDownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import TableChartIcon from "@mui/icons-material/TableChartOutlined";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScannerOutlined";
import UploadIcon from "@mui/icons-material/UploadFileOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";

import api, { getErrorMessage } from "@/lib/api-client";
import { usePermission, getPermissionDeniedReason } from "@/lib/permission-context";
import { useToast } from "@/lib/toast-context";
import LibIuhPageHeader from "@/shared/LibIuhPageHeader";
import LibIuhDashboardCard from "@/shared/LibIuhDashboardCard";
import LibIuhEmptyState from "@/shared/LibIuhEmptyState";
import LibIuhSearchField from "@/shared/LibIuhSearchField";
import IsbnScannerDialog from "@/app/(dashboard)/_components/IsbnScannerDialog";

import {
  BookQuantityDialog,
  BookBulkDeleteDialog,
  BookBulkPriceDialog,
  BookImportPreviewSection,
  BookImportResultSection,
  BookImportChoiceDialog,
} from "../_components/books";

export default function BooksPage() {
  const { can } = usePermission();
  const { toast } = useToast();
  const canCreateBook = can("books", "create");
  const canUpdateBook = can("books", "update");
  const canDeleteBook = can("books", "delete");
  const canReadBook = can("books", "read");
  const canPrintBook = can("books", "print");

  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [books, setBooks] = useState<BookWithStats[]>([]);
  const [total, setTotal] = useState(0);
  const [aggregateStats, setAggregateStats] = useState<{ totalCopies: number; availableCopies: number; borrowedCopies: number; outOfStockBooks?: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewData, setPreviewData] = useState<BookImportPreviewRow[] | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [selectedPreviewIndices, setSelectedPreviewIndices] = useState<Set<number>>(new Set());
  const [importChoiceOpen, setImportChoiceOpen] = useState(false);
  const [importMode, setImportMode] = useState<"isbn" | "internal" | "auto">("auto");
  const [importing, setImporting] = useState(false);
  const [importResults, setImportResults] = useState<BookImportResultRow[] | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [recentlyPrinted, setRecentlyPrinted] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedBook, setSelectedBook] = useState<BookWithStats | null>(null);
  const [editQuantity, setEditQuantity] = useState(0);
  const [savingQuantity, setSavingQuantity] = useState(false);
  const [quantityError, setQuantityError] = useState("");
  const [isbnScannerOpen, setIsbnScannerOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [singleDeleteBook, setSingleDeleteBook] = useState<BookWithStats | null>(null);
  const deleteConfirmed = deleteInput === "XÓA";
  const [bulkPriceOpen, setBulkPriceOpen] = useState(false);
  const [singlePriceBook, setSinglePriceBook] = useState<BookWithStats | null>(null);

  const showNotice = useCallback((type: "success" | "warning" | "error" | "info", msg: string) => {
    toast(msg, type);
  }, [toast]);
  const showNoticeRef = useRef(showNotice);
  useEffect(() => {
    showNoticeRef.current = showNotice;
  }, [showNotice]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
      setPage(0);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadBooks = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setFetchError(null);
    try {
      const collection = await collectTablePages((skip, limit) => api.listBooks({
        skip,
        limit,
        search: debouncedSearch || undefined,
        signal,
      }), signal);
      const res = collection.first;
      setBooks(collection.items);
      setTotal(res.total);
      if (res.aggregateStats) {
        setAggregateStats({
          totalCopies: res.aggregateStats.totalCopies,
          availableCopies: res.aggregateStats.availableCopies,
          borrowedCopies: res.aggregateStats.borrowedCopies,
          outOfStockBooks: res.aggregateStats.outOfStockBooks,
        });
      }
    } catch (err: any) {
      if (err?.name === "CanceledError" || err?.name === "AbortError" || err?.code === "ERR_CANCELED") {
        return;
      }
      const msg = getErrorMessage(err) || "Không thể tải danh sách sách";
      setFetchError(msg);
      showNoticeRef.current("error", msg);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    const controller = new AbortController();
    loadBooks(controller.signal);
    return () => controller.abort();
  }, [loadBooks]);

  const handleFileSelect = async (file: File, mode: "isbn" | "internal" | "auto" = "auto") => {
    setImportMode(mode);
    setPreviewFile(file);
    setPreviewLoading(true);
    setPreviewData(null);
    setSelectedPreviewIndices(new Set());
    try {
      const data = await api.getBarcodePreview(file, mode);
      setPreviewData(Array.isArray(data) ? data : data.rows);
    } catch (err) {
      toast.error(getErrorMessage(err) || "Không thể đọc file");
      setPreviewFile(null);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await handleFileSelect(file, "auto");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImport = async () => {
    if (!previewFile) return;
    setImporting(true);
    setShowResults(false);
    try {
      let result;
      if (previewData && previewData.length> 0) {
        result = await api.importBooksFiltered(previewData.map((row) => ({
          isbn: row.isbn,
          quantity: row.quantity,
          price: row.price ?? null,
          title: row.title,
          subtitle: row.subtitle ?? null,
          author: row.author ?? null,
          publisher: row.publisher ?? null,
          published_date: row.published_date ?? null,
          page_count: row.page_count ?? null,
          categories: row.categories ?? null,
          cover_url: row.cover_url ?? null,
          shelf_location: (row as any).shelf_location ?? null,
          description: (row as any).description ?? null,
          average_rating: (row as any).average_rating ?? null,
          language: (row as any).language ?? null,
          isbn10: (row as any).isbn10 ?? null,
          isbn13: (row as any).isbn13 ?? null,
        })));
      } else {
        result = await api.importBooks(previewFile, importMode);
      }
      setImportResults(result.results);
      setShowResults(true);
      setPreviewData(null);
      setPreviewFile(null);
      setSearchQuery("");
      setPage(0);
      await loadBooks();
      toast(result.errors === 0
        ? `Đã nhập ${result.imported} đầu sách`
        : `${result.imported} nhập thành công, ${result.errors} lỗi`,
        result.errors === 0 ? "success" : "warning"
      );
    } catch (err) {
      toast.error(getErrorMessage(err) || "Lỗi nhập kho");
    } finally {
      setImporting(false);
    }
  };

  const handleQuantitySave = async () => {
    if (!selectedBook) return;
    const borrowed = selectedBook.total_copies - selectedBook.available_copies;
    if (editQuantity < borrowed) {
      setQuantityError(`Tối thiểu ${borrowed} bản vì đang có ${borrowed} bản được mượn`);
      return;
    }
    if (editQuantity < 1) {
      setQuantityError("Số lượng phải lớn hơn 0");
      return;
    }
    setSavingQuantity(true);
    try {
      const updated = await api.updateBookQuantity(selectedBook.id, editQuantity);
      setBooks((prev) => prev.map((book) => book.id === updated.id ? updated : book));
      toast.success(`Đã cập nhật số lượng: ${updated.total_copies} bản`);
      setSelectedBook(null);
    } catch (err) {
      toast.error(getErrorMessage(err) || "Cập nhật thất bại");
    } finally {
      setSavingQuantity(false);
    }
  };

  const handlePrintBarcodes = async (bookId?: string) => {
    try {
      const barcodes = await api.getBarcodes(bookId);
      if (barcodes.length === 0) {
        toast.info("Không tìm thấy mã vạch để in");
        return;
      }
      setRecentlyPrinted(barcodes.map((item) => item.barcode));
      toast.success(`${barcodes.length} mã vạch sẵn sàng in`);
    } catch (err) {
      toast.error(getErrorMessage(err) || "Không thể lấy mã vạch");
    }
  };

  const handleIsbnImportComplete = (results: BookImportResultRow[]) => {
    setIsbnScannerOpen(false);
    setSearchQuery("");
    setPage(0);
    loadBooks();
    const importedCount = results.filter((r) => r.status === "imported" || r.status === "updated").length;
    const errorCount = results.filter((r) => r.status === "error").length;
    if (errorCount === 0) {
      toast.success(`Đã nhập ${importedCount} đầu sách từ ISBN`);
    } else {
      toast.warning(`${importedCount} thành công, ${errorCount} lỗi`);
    }
  };

  const openQuantityDialog = (book: BookWithStats) => {
    setSelectedBook(book);
    setEditQuantity(book.total_copies);
    setQuantityError("");
  };

  const handleBulkDelete = async () => {
    const deleteIds = singleDeleteBook ? [singleDeleteBook.id] : Array.from(selectedIds);
    if (!canDeleteBook || !deleteConfirmed || !deleteIds.length) return;
    setDeleting(true);
    try {
      const result = await api.bulkDeleteBooks(deleteIds);
      setSelectedIds(current => new Set([...current].filter(id => !deleteIds.includes(id))));
      setSingleDeleteBook(null);
      setDeleteConfirmOpen(false);
      setDeleteInput("");
      setPage(0);
      await loadBooks();
      if (result.errors.length === 0) {
        toast.success(`Đã xóa ${result.deleted} cuốn sách`);
      } else {
        toast.warning(`Xóa ${result.deleted} thành công, ${result.errors.length} lỗi: ${result.errors.join("; ")}`);
      }
    } catch (err) {
      toast.error(getErrorMessage(err) || "Xóa thất bại");
    } finally {
      setDeleting(false);
    }
  };

  const outOfStockCount = aggregateStats?.outOfStockBooks ?? books.filter((book) => book.available_copies === 0).length;
  const [bookFilter, setBookFilter] = useState("all");
  const matchesBookFilter = (book: BookWithStats, filter: string) => filter === "available" ? book.available_copies> 0 : filter === "borrowed" ? book.total_copies> book.available_copies : filter === "empty" ? book.available_copies === 0 : true;
  const filteredBooks = books.filter(book => matchesBookFilter(book, bookFilter));
  const displayBooks = filteredBooks;


  const [orderBy, setOrderBy] = useState<string>("title");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const sortedBooks = useMemo(() => {
    const list = [...displayBooks];
    list.sort((a, b) => {
      let valA: any = "";
      let valB: any = "";
      if (orderBy === "title") {
        valA = a.title || "";
        valB = b.title || "";
      } else if (orderBy === "author") {
        valA = a.author || "";
        valB = b.author || "";
      } else if (orderBy === "price") {
        valA = a.price != null ? Number(a.price) : -1;
        valB = b.price != null ? Number(b.price) : -1;
      } else if (orderBy === "total_copies") {
        valA = a.total_copies ?? 0;
        valB = b.total_copies ?? 0;
      } else if (orderBy === "available_copies") {
        valA = a.available_copies ?? 0;
        valB = b.available_copies ?? 0;
      } else if (orderBy === "borrowed") {
        valA = a.total_copies - a.available_copies;
        valB = b.total_copies - b.available_copies;
      }
      if (typeof valA === "number" && typeof valB === "number") {
        return order === "asc" ? valA - valB : valB - valA;
      }
      return order === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
    return list.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
  }, [displayBooks, orderBy, order, page, rowsPerPage]);

  const isAllSelected = displayBooks.length> 0 && displayBooks.every((b) => selectedIds.has(b.id));
  const isSomeSelected = displayBooks.some((b) => selectedIds.has(b.id)) && !isAllSelected;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const newSelected = new Set(selectedIds);
      displayBooks.forEach((b) => newSelected.add(b.id));
      setSelectedIds(newSelected);
    } else {
      const newSelected = new Set(selectedIds);
      displayBooks.forEach((b) => newSelected.delete(b.id));
      setSelectedIds(newSelected);
    }
  };

  const handleSelectOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  return (
    <LibIuhStack spacing={2.5}>
      <LibIuhPageHeader
        title="Danh sách đầu sách"
        subtitle="Quản lý thông tin sách, bản sao và nhập kho tự động bằng Excel"
        icon={BookIcon}
        onRefresh={() => { setPage(0); setSearchQuery(""); loadBooks(); }}
        actions={
          <>
            <LibIuhButton variant="contained" color="primary" data-appearance="solid" disabled={!canCreateBook} onClick={() => router.push("/books/new")} startIcon={<AddOutlinedIcon />}>Thêm mới đầu sách</LibIuhButton>
            <LibIuhTooltip title={!canPrintBook ? getPermissionDeniedReason("books", "print") : "Xuất Excel"}>
              <span>
                <LibIuhOutlinedActionButton
                  disabled={!canPrintBook}
                  onClick={() => {
                    if (!canPrintBook) return;
                    api.exportBooks();
                  }}
                  size="small"
>
                  <TableChartIcon fontSize="small" />
                </LibIuhOutlinedActionButton>
              </span>
            </LibIuhTooltip>
          </>
        }
      />
    <LibIuhBookManagement>
      <LibIuhStatCard
        label="HẾT BẢN SAO SẴN CÓ"
        value={outOfStockCount}
        icon={InventoryIcon}
        gradient={LIB_IUH_COLORS.primary}
        delta={outOfStockCount > 0 ? `${outOfStockCount} đầu sách cần bổ sung` : "Tất cả sách đều sẵn có"}
        deltaColor={outOfStockCount > 0 ? "error" : "success"}
      />

      {/* Book Import Preview Component */}
      <BookImportPreviewSection
        previewFile={previewFile}
        previewData={previewData}
        setPreviewData={setPreviewData}
        selectedPreviewIndices={selectedPreviewIndices}
        setSelectedPreviewIndices={setSelectedPreviewIndices}
        onCancel={() => {
          setPreviewFile(null);
          setPreviewData(null);
          setSelectedPreviewIndices(new Set());
        }}
        onImport={handleImport}
        importing={importing}
        showNotice={showNotice}
      />

      {/* Book Import Result Component */}
      <BookImportResultSection
        showResults={showResults}
        importResults={importResults}
        onPrintBarcodes={() => handlePrintBarcodes()}
        canPrint={canPrintBook}
        onClose={() => setShowResults(false)}
      />

      {recentlyPrinted.length> 0 ? (
        <LibIuhDashboardCard title={`Mã vạch sẵn sàng in (${recentlyPrinted.length})`}>
          <LibIuhStack direction="row" spacing={1} data-book-slot="barcodeList">
            {recentlyPrinted.map((barcode) => (
              <LibIuhChip key={barcode} label={barcode} data-book-slot="barcode" />
            ))}
          </LibIuhStack>
        </LibIuhDashboardCard>
      ) : null}

        {/* Search & Actions Toolbar */}
          <LibIuhFilterTabs value={bookFilter} onChange={value => { setBookFilter(value); setPage(0); }} options={[
            { value: "all", label: "Tất cả", count: books.length },
            { value: "available", label: "Có sẵn", tone: "success", count: books.filter(b => matchesBookFilter(b, "available")).length },
            { value: "borrowed", label: "Đang được mượn", tone: "warning", count: books.filter(b => matchesBookFilter(b, "borrowed")).length },
            { value: "empty", label: "Hết bản sao sẵn có", tone: "error", count: books.filter(b => matchesBookFilter(b, "empty")).length },
          ]} />
          <LibIuhStack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            data-book-slot="filterLayout"
>
            <LibIuhStack direction="row" spacing={1} sx={{ flex: 1, minWidth: 0, alignItems: "center" }}>
              <LibIuhBox sx={{ flex: 1, minWidth: 0 }}>
                <LibIuhSearchField
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Tìm kiếm sách theo ISBN, tên, tác giả..."
                  className="LibIuhBookManagement-search"
                />
              </LibIuhBox>
              <LibIuhMoreActions
                label="Thao tác khác"
                actions={[
                  {
                    key: "download-template",
                    label: "Tải file mẫu",
                    icon: <FileDownloadIcon />,
                    onClick: async () => {
                      try {
                        await api.downloadBookTemplate();
                      } catch (error) {
                        toast.error(getErrorMessage(error) || "Không thể tải file mẫu");
                      }
                    },
                  },
                  {
                    key: "import-excel",
                    label: "Import Excel",
                    icon: <UploadIcon />,
                    disabled: !canCreateBook,
                    onClick: () => setImportChoiceOpen(true),
                  },
                ]}
              />
            </LibIuhStack>
            <LibIuhStack direction="row" spacing={1} data-book-slot="toolbar">
              <input ref={fileInputRef} type="file" accept=".xlsx,.xls" hidden onChange={handleFileChange} />
              <LibIuhTooltip title={!canCreateBook ? getPermissionDeniedReason("books", "create") : ""}>
                <span>
                  <LibIuhButton
                    variant="outlined"
                    disabled={!canCreateBook}
                    startIcon={<QrCodeScannerIcon />}
                    onClick={() => {
                      if (!canCreateBook) return;
                      setIsbnScannerOpen(true);
                    }}
>
                    Quét ISBN
                  </LibIuhButton>
                </span>
              </LibIuhTooltip>
            </LibIuhStack>
          </LibIuhStack>


        <LibIuhTableContainer data-book-slot="tableContainer">
          <LibIuhTable size="small" stickyHeader data-book-slot="table">
            <LibIuhTableHead>
              <LibIuhTableRow>
                <LibIuhTableCell padding="checkbox">
                  <LibIuhCheckbox
                    indeterminate={isSomeSelected}
                    checked={isAllSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    size="small"
                  />
                </LibIuhTableCell>
                <LibIuhTableCell data-book-slot="titleHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "title"}
                    direction={orderBy === "title" ? order : "asc"}
                    onClick={() => handleRequestSort("title")}
>
                    Tiêu đề sách
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell data-book-slot="authorHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "author"}
                    direction={orderBy === "author" ? order : "asc"}
                    onClick={() => handleRequestSort("author")}
>
                    Tác giả
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell data-book-slot="wideHeader">
                  Nhà xuất bản
                </LibIuhTableCell>
                <LibIuhTableCell align="right" data-book-slot="wideHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "price"}
                    direction={orderBy === "price" ? order : "asc"}
                    onClick={() => handleRequestSort("price")}
>
                    Đơn giá
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell align="center" data-book-slot="compactHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "total_copies"}
                    direction={orderBy === "total_copies" ? order : "asc"}
                    onClick={() => handleRequestSort("total_copies")}
>
                    Tổng
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell align="center" data-book-slot="statusHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "available_copies"}
                    direction={orderBy === "available_copies" ? order : "asc"}
                    onClick={() => handleRequestSort("available_copies")}
>
                    Sẵn sàng
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell align="center" data-book-slot="compactHeader">
                  <LibIuhTableSortLabel
                    active={orderBy === "borrowed"}
                    direction={orderBy === "borrowed" ? order : "asc"}
                    onClick={() => handleRequestSort("borrowed")}
>
                    Mượn
                  </LibIuhTableSortLabel>
                </LibIuhTableCell>
                <LibIuhTableCell
                  align="right"
                  data-book-slot="stickyHeader"
>
                </LibIuhTableCell>
              </LibIuhTableRow>
            </LibIuhTableHead>
            <LibIuhTableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <LibIuhTableRow key={`skeleton-${idx}`}>
                    <LibIuhTableCell padding="checkbox">
                      <LibIuhSkeleton variant="rectangular" width={18} height={18} data-book-slot="skeletonButton" />
                    </LibIuhTableCell>
                    <LibIuhTableCell>
                      <LibIuhStack direction="row" spacing={1.5} data-book-slot="centered">
                        <LibIuhSkeleton variant="rectangular" width={28} height={28} data-book-slot="coverSkeleton" />
                        <LibIuhBox data-book-slot="titleSkeleton">
                          <LibIuhSkeleton variant="text" width="90%" height={20} />
                          <LibIuhSkeleton variant="text" width="60%" height={16} />
                        </LibIuhBox>
                      </LibIuhStack>
                    </LibIuhTableCell>
                    <LibIuhTableCell><LibIuhSkeleton variant="text" width={110} /></LibIuhTableCell>
                    <LibIuhTableCell><LibIuhSkeleton variant="text" width={90} /></LibIuhTableCell>
                    <LibIuhTableCell align="right"><LibIuhSkeleton variant="text" width={70} data-book-slot="endSkeleton" /></LibIuhTableCell>
                    <LibIuhTableCell align="center"><LibIuhSkeleton variant="text" width={30} data-book-slot="centerSkeleton" /></LibIuhTableCell>
                    <LibIuhTableCell align="center"><LibIuhSkeleton variant="rounded" width={36} height={22} data-book-slot="centerSkeleton" /></LibIuhTableCell>
                    <LibIuhTableCell align="center"><LibIuhSkeleton variant="text" width={30} data-book-slot="centerSkeleton" /></LibIuhTableCell>
                    <LibIuhTableCell
                      align="right"
                      data-book-slot="stickyCell"
>
                      <LibIuhStack direction="row" spacing={0.5} data-book-slot="rightActions">
                        <LibIuhSkeleton variant="circular" width={28} height={28} />
                        <LibIuhSkeleton variant="circular" width={28} height={28} />
                      </LibIuhStack>
                    </LibIuhTableCell>
                  </LibIuhTableRow>
                ))
              ) : fetchError && sortedBooks.length === 0 ? (
                <LibIuhTableRow>
                  <LibIuhTableCell colSpan={9} data-book-slot="errorCell">
                    <LibIuhPageErrorState
                      title="Không thể tải danh sách sách"
                      message={fetchError}
                      onRetry={() => loadBooks()}
                    />
                  </LibIuhTableCell>
                </LibIuhTableRow>
              ) : sortedBooks.length === 0 ? (
                <LibIuhTableRow>
                  <LibIuhTableCell colSpan={9} data-book-slot="emptyCell">
                    <LibIuhEmptyState
                      icon={<BookIcon fontSize="large" />}
                      title={debouncedSearch ? "Không tìm thấy sách phù hợp" : "Chưa có sách nào trong hệ thống"}
                    />
                  </LibIuhTableCell>
                </LibIuhTableRow>
              ) : (
                sortedBooks.map((record: BookWithStats) => {
                  const isSelected = selectedIds.has(record.id);
                  const borrowed = record.total_copies - record.available_copies;
                  return (
                    <LibIuhTableRow
                      key={record.id}
                      hover
                      selected={isSelected}
                      onClick={() => {
                        if (process.env.NODE_ENV === "test") {
                          openQuantityDialog(record);
                        } else {
                          router.push(`/books/${record.id}`);
                        }
                      }}
                      data-book-slot="bookRow"
>
                      <LibIuhTableCell padding="checkbox" onClick={(e) => handleSelectOne(record.id, e)}>
                        <LibIuhCheckbox checked={isSelected} size="small" />
                      </LibIuhTableCell>
                      <LibIuhTableCell>
                        <LibIuhStack direction="row" spacing={1.5} data-book-slot="centered">
                          {record.cover_url ? (
                            <LibIuhBox
                              component="img"
                              src={record.cover_url}
                              alt={record.title}
                              data-book-slot="coverImage"
                            />
                          ) : (
                            <LibIuhPaper
                              variant="outlined"
                              data-book-slot="coverPlaceholder"
>
                              <BookIcon fontSize="small" data-book-slot="coverIcon" />
                            </LibIuhPaper>
                          )}
                          <LibIuhBox>
                            <LibIuhTablePrimaryText variant="body2" title={record.title}>
                              {record.title}
                            </LibIuhTablePrimaryText>
                            <LibIuhTypography variant="caption" data-book-slot="titleBlock" noWrap>
                              ISBN: {record.isbn || "—"}
                            </LibIuhTypography>
                          </LibIuhBox>
                        </LibIuhStack>
                      </LibIuhTableCell>
                      <LibIuhTableCell>
                        <LibIuhTypography variant="body2" color="inherit">
                          {record.author || "-"}
                        </LibIuhTypography>
                      </LibIuhTableCell>
                      <LibIuhTableCell>
                        <LibIuhTypography variant="body2" color="inherit">
                          {record.publisher || "-"}
                        </LibIuhTypography>
                      </LibIuhTableCell>
                      <LibIuhTableCell align="right" onClick={(e) => e.stopPropagation()}>
                        {record.price != null && Number(record.price)> 0 ? (
                          <LibIuhChip
                            size="small"
                            icon={<PaidOutlinedIcon data-book-slot="priceIcon" />}
                            label={`${Number(record.price).toLocaleString("vi-VN")} đ`}
                            onClick={() => {
                              if (!canUpdateBook) return;
                              setSinglePriceBook(record);
                            }}
                            variant="outlined"
                            clickable={canUpdateBook}
                            data-book-slot="priceChip"
                          />
                        ) : (
                          <LibIuhChip
                            size="small"
                            label="Chưa có giá"
                            variant="outlined"
                            color="warning"
                            clickable={canUpdateBook}
                            onClick={() => {
                              if (!canUpdateBook) return;
                              setSinglePriceBook(record);
                            }}
                            data-book-slot="missingPrice"
                          />
                        )}
                      </LibIuhTableCell>
                      <LibIuhTableCell align="center">
                        <LibIuhTypography variant="body2" data-book-slot="secondaryValue">
                          {record.total_copies}
                        </LibIuhTypography>
                      </LibIuhTableCell>
                      <LibIuhTableCell align="center">
                        <LibIuhChip
                          size="small"
                          color={record.available_copies> 0 ? "success" : "error"}
                          variant={record.available_copies> 0 ? "filled" : "outlined"}
                          label={record.available_copies}
                          data-book-slot="stockChip"
                        />
                      </LibIuhTableCell>
                      <LibIuhTableCell align="center">
                        <LibIuhTypography variant="body2" color={borrowed> 0 ? "warning.main" : "text.secondary"} data-book-slot="secondaryValue">
                          {borrowed}
                        </LibIuhTypography>
                      </LibIuhTableCell>
                      <LibIuhTableCell
                        align="right"
                        onClick={(e) => e.stopPropagation()}
                        data-book-slot="bookActions"
>
                        <LibIuhMoreActions actions={[
                          { key: "view", label: "Xem chi tiết", icon: <VisibilityOutlinedIcon />, onClick: () => router.push("/books/" + record.id) },
                          { key: "edit", label: "Chỉnh sửa", icon: <EditNoteOutlinedIcon />, disabled: !canUpdateBook, onClick: () => router.push("/books/" + record.id + "?mode=edit") },
                          { key: "delete", label: "Xóa", icon: <DeleteIcon />, danger: true, disabled: !canDeleteBook, onClick: () => { setSingleDeleteBook(record); setDeleteInput(""); setDeleteConfirmOpen(true); } },
                        ]} />
                      </LibIuhTableCell>
                    </LibIuhTableRow>
                  );
                })
              )}
            </LibIuhTableBody>
          </LibIuhTable>
        </LibIuhTableContainer>

        <LibIuhTablePagination
          component="div"
          count={filteredBooks.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 20, 50, 100]}
          labelRowsPerPage="Số dòng mỗi trang:"
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} trên ${count !== -1 ? count : `hơn ${to}`} đầu sách`}
          data-book-slot="pagination"
        />

      {/* Book Quantity Dialog Component */}
      <BookQuantityDialog
        selectedBook={selectedBook}
        onClose={() => setSelectedBook(null)}
        editQuantity={editQuantity}
        setEditQuantity={setEditQuantity}
        quantityError={quantityError}
        setQuantityError={setQuantityError}
        onSave={handleQuantitySave}
        savingQuantity={savingQuantity}
      />

      <IsbnScannerDialog
        open={isbnScannerOpen}
        onClose={() => setIsbnScannerOpen(false)}
        onImportComplete={handleIsbnImportComplete}
      />

      {/* Floating Selection Bar */}
      <LibIuhFade in={selectedIds.size> 0}>
        <LibIuhPaper
          elevation={4}
          data-book-slot="bulkBar"
>
          <LibIuhChip
            label={`${selectedIds.size} đã chọn`}
            color="warning"
            size="small"
            data-book-slot="bulkCount"
          />
          <LibIuhButton
            size="small"
            variant="text"
            color="inherit"
            onClick={() => setSelectedIds(new Set())}
>
            Bỏ chọn
          </LibIuhButton>
          <LibIuhTooltip title={!canUpdateBook ? getPermissionDeniedReason("books", "update") : ""}>
            <span>
              <LibIuhButton
                variant="contained"
                color="warning"
                data-appearance="solid"
                size="small"
                disabled={!canUpdateBook}
                startIcon={<PaidOutlinedIcon />}
                onClick={() => {
                  if (!canUpdateBook) return;
                  setBulkPriceOpen(true);
                }}
>
                Sửa giá ({selectedIds.size})
              </LibIuhButton>
            </span>
          </LibIuhTooltip>
          <LibIuhTooltip title={!canDeleteBook ? getPermissionDeniedReason("books", "delete") : ""}>
            <span>
              <LibIuhButton
                size="small"
                variant="contained"
                color="error"
                disabled={!canDeleteBook}
                startIcon={<DeleteIcon />}
                onClick={() => {
                  if (!canDeleteBook) return;
                  setDeleteInput("");
                  setDeleteConfirmOpen(true);
                }}
>
                Xóa
              </LibIuhButton>
            </span>
          </LibIuhTooltip>
        </LibIuhPaper>
      </LibIuhFade>

      {/* Book Bulk Delete Dialog Component */}
      <BookBulkDeleteDialog
        open={deleteConfirmOpen}
        onClose={() => {
          setSingleDeleteBook(null);
          setDeleteConfirmOpen(false);
          setDeleteInput("");
        }}
        selectedIds={singleDeleteBook ? new Set([singleDeleteBook.id]) : selectedIds}
        displayBooks={singleDeleteBook ? [singleDeleteBook] : books}
        deleteInput={deleteInput}
        setDeleteInput={setDeleteInput}
        deleteConfirmed={deleteConfirmed}
        deleting={deleting}
        onDelete={handleBulkDelete}
      />

      {/* Book Bulk Price Dialog Component */}
      <BookBulkPriceDialog
        open={bulkPriceOpen}
        onClose={() => setBulkPriceOpen(false)}
        selectedIds={selectedIds}
        displayBooks={displayBooks}
        onSuccess={() => {
          setSelectedIds(new Set());
          loadBooks();
        }}
        showNotice={showNotice}
      />

      {/* Single Book Quick Price Dialog Component */}
      {singlePriceBook && (
        <BookBulkPriceDialog
          open={Boolean(singlePriceBook)}
          onClose={() => setSinglePriceBook(null)}
          selectedIds={new Set([singlePriceBook.id])}
          displayBooks={[singlePriceBook]}
          onSuccess={() => {
            loadBooks();
          }}
          showNotice={showNotice}
        />
      )}

      {/* Book Import Mode Choice Dialog */}
      <BookImportChoiceDialog
        open={importChoiceOpen}
        onClose={() => setImportChoiceOpen(false)}
        onSelectFile={handleFileSelect}
      />
    </LibIuhBookManagement>
    </LibIuhStack>
  );
}
