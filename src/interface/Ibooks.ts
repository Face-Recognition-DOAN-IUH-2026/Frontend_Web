import type React from "react";

import type { CopyCondition, CopyStatus } from "@/lib/constants/copy";

export type { CopyCondition, CopyStatus };

export interface BookCopy {
  id: string;
  book_id: string;
  barcode: string;
  is_available: boolean;
  shelf_location: string | null;
  condition?: CopyCondition;
  status?: CopyStatus;
  imported_at?: string;
  condition_label?: string;
  status_label?: string;
  created_at?: string;
  updated_at?: string;
}

export interface BookCopyBorrowHistoryItem {
  id: string;
  barcode: string;
  patron_name: string | null;
  slip_id: string | null;
  borrow_at: string;
  due_at: string;
  return_at: string | null;
  status: string;
  return_condition: string | null;
}

export interface BookCopyBorrowHistoryResponse {
  items: BookCopyBorrowHistoryItem[];
  total: number;
}

export interface BookInfo {
  id: string;
  isbn: string;
  title: string;
  subtitle: string | null;
  author: string | null;
  cover_url: string | null;
  publisher: string | null;
  published_date: string | null;
  description: string | null;
  page_count: number | null;
  categories: string | null;
  average_rating: number | null;
  language: string | null;
  isbn10: string | null;
  isbn13: string | null;
  shelf_location: string | null;
  price?: number | null;
  copies: BookCopy[];
}

export interface BookWithStats {
  id: string;
  isbn: string;
  title: string;
  subtitle: string | null;
  author: string | null;
  cover_url: string | null;
  publisher: string | null;
  published_date: string | null;
  description: string | null;
  page_count: number | null;
  categories: string | null;
  average_rating: number | null;
  language: string | null;
  isbn10: string | null;
  isbn13: string | null;
  shelf_location: string | null;
  price?: number | null;
  is_available: boolean;
  total_copies: number;
  available_copies: number;
  created_at: string;
  updated_at: string;
}

export interface BooksListResponse {
  items: BookWithStats[];
  total: number;
  skip: number;
  limit: number;
  aggregateStats: {
    totalCopies: number;
    availableCopies: number;
    borrowedCopies: number;
    outOfStockBooks?: number;
  };
}

export interface BookCopyData {
  id: string;
  book_id: string;
  barcode: string;
  is_available: boolean;
  shelf_location: string | null;
  condition?: CopyCondition;
  status?: CopyStatus;
  imported_at?: string;
  condition_label?: string;
  status_label?: string;
}

export interface BookImportPreviewRow {
  isbn: string;
  quantity: number;
  price?: number | null;
  title: string | null;
  subtitle: string | null;
  author: string | null;
  publisher: string | null;
  published_date: string | null;
  page_count: number | null;
  categories: string | null;
  cover_url: string | null;
  shelf_location?: string | null;
  description: string | null;
  average_rating: number | null;
  language: string | null;
  isbn10: string | null;
  isbn13: string | null;
  barcodes: string[];
  status: string;
  message: string | null;
}

export interface BookImportPreviewResponse {
  rows: BookImportPreviewRow[];
  total_rows: number;
  valid_rows: number;
  invalid_rows: number;
}

export interface BookImportResultRow {
  isbn: string;
  title: string;
  quantity: number;
  price?: number | null;
  barcodes: string[];
  status: string;
  message: string | null;
}

export interface BookImportResponse {
  success: boolean;
  total_rows: number;
  imported: number;
  skipped: number;
  errors: number;
  results: BookImportResultRow[];
}

export interface UpdateBookQuantityRequest {
  quantity: number;
}

export interface BookQuantityDialogProps {
  selectedBook: BookWithStats | null;
  onClose: () => void;
  editQuantity: number;
  setEditQuantity: (q: number) => void;
  quantityError: string;
  setQuantityError: (err: string) => void;
  onSave: () => void;
  savingQuantity: boolean;
}

export interface BookBulkDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  selectedIds: Set<string>;
  displayBooks: BookWithStats[];
  deleteInput: string;
  setDeleteInput: (val: string) => void;
  deleteConfirmed: boolean;
  deleting: boolean;
  onDelete: () => void;
}

export interface BookBulkPriceDialogProps {
  open: boolean;
  onClose: () => void;
  selectedIds: Set<string>;
  displayBooks: BookWithStats[];
  onSuccess: () => void;
  showNotice: (severity: "success" | "error" | "warning" | "info", message: string) => void;
}

export interface BarcodeRangeListProps {
  barcodes?: string[];
}

export interface BookImportPreviewSectionProps {
  previewFile: File | null;
  previewData: BookImportPreviewRow[] | null;
  setPreviewData: React.Dispatch<React.SetStateAction<BookImportPreviewRow[] | null>>;
  selectedPreviewIndices: Set<number>;
  setSelectedPreviewIndices: React.Dispatch<React.SetStateAction<Set<number>>>;
  onCancel: () => void;
  onImport: () => void;
  importing: boolean;
  showNotice: (severity: "success" | "error" | "warning" | "info", message: string) => void;
}

export interface BookImportResultSectionProps {
  showResults: boolean;
  importResults: BookImportResultRow[] | null;
  onPrintBarcodes: () => void;
  canPrint?: boolean;
  onClose?: () => void;
}

export interface BookCopiesTableProps {
  bookId: string;
  isbn?: string;
  copies?: BookCopy[];
  loading?: boolean;
  onRefresh: () => void;
  renderHeader?: (actions: React.ReactNode) => React.ReactNode;
  showNotice: (
    severity: "success" | "error" | "warning" | "info",
    message: string
  ) => void;
}

export interface BookImportChoiceDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectFile: (file: File, mode: "isbn" | "internal") => void;
}

export interface BookProps {
  coverUrl: string;
}

export interface ScannedItem {
  isbn: string;
  quantity: number;
  lookup: BookWithStats | null;
  loading: boolean;
}

export interface BookCardData {
  title: string;
  author?: string;
  isbn?: string;
  categories?: string;
  description?: string;
  cover_url?: string;
  publisher?: string;
  published_date?: string;
  page_count?: number;
  language?: string;
  source?: "database" | "google_books" | "not_found";
}

export interface BookCardProps {
  data: BookCardData;
  showActions?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export interface BookLocationCardProps {
  data: BookCardData & { shelf_location?: string };
}
