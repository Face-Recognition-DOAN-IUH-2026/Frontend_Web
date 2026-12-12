import type { StaffActiveBorrowerSummary, StaffPatronActiveBorrowsResponse, BorrowRecord, PaymentOrderResponse, PendingPaymentOrder } from "@/interface/Iborrow";
import type { BorrowerFilter } from "@/app/(dashboard)/_components/return/ReturnBorrowerList";

export interface FineBracket {
  from: number;
  to: number | null;
  amount: number;
}

export interface FineConfigDto {
  fine_brackets?: FineBracket[];
  fine_per_day?: number;
  damage_fee_pct?: { minor: number; major: number; lost: number };
  damage_fee_fixed?: { minor: number; major: number; lost: number };
  fallback_book_price?: number;
  fine_lock_threshold_days?: number;
}

export interface ReturnMetricsProps {
  totals: {
    borrowers: number;
    books: number;
    overdue: number;
  };
}

export interface ReturnBorrowerListProps {
  filteredBorrowers: StaffActiveBorrowerSummary[];
  selectedStudentCode: string | null;
  onSelectBorrower: (code: string) => void;
  search: string;
  onSearchChange: (search: string) => void;
  filter: BorrowerFilter;
  filterCounts: Record<BorrowerFilter, number>;
  onFilterChange: (filter: BorrowerFilter) => void;
  loading: boolean;
  selectedBorrower: StaffActiveBorrowerSummary | null;
  onOpenScanner: () => void;
  onOpenOverdueGuide: () => void;
}

export interface ReturnActiveBorrowsProps {
  selectedBorrower: StaffActiveBorrowerSummary | null;
  detail: StaffPatronActiveBorrowsResponse | null;
  detailError?: string | null;
  loadingDetail: boolean;
  returningId: string | null;
  onConfirmReturn: (record: BorrowRecord) => void;
}

export interface ScannedReturnItem {
  isbn: string;
  record: BorrowRecord;
  condition: string;
}

export interface ReturnScannerDialogProps {
  open: boolean;
  onClose: () => void;
  detail: StaffPatronActiveBorrowsResponse | null;
  fineConfig?: FineConfigDto | null;
  onBatchComplete: (qrRecords?: BorrowRecord[]) => Promise<void>;
  showNotice: (type: "success" | "warning" | "error" | "info", msg: string, duration?: number) => void;
}

export interface PaymentChoice {
  isPaidImmediately: boolean;
  paymentMethod: "cash" | "qr_code";
  isProxyReturn?: boolean;
  proxyReturnerInfo?: string;
  patronOutside?: boolean;
}

export interface ReturnConfirmDialogProps {
  record: BorrowRecord | null;
  detail: StaffPatronActiveBorrowsResponse | null;
  condition: string;
  note?: string;
  fineConfig?: FineConfigDto | null;
  onConditionChange: (val: string) => void;
  onNoteChange?: (val: string) => void;
  onClose: () => void;
  onConfirm: (payment: PaymentChoice) => void;
  loading: boolean;
}

export interface ReturnReceiptProps {
  record: BorrowRecord | null;
  patron?: { full_name?: string | null; student_code?: string | null } | null;
  onClose: () => void;
}

export interface DynamicQrPaymentDialogProps {
  open: boolean;
  order: PaymentOrderResponse | null;
  patronName?: string;
  studentCode?: string;
  onClose: () => void;
  onSuccess: (orderCode: string) => void;
  onRegenerate?: () => void;
}

export interface FinesLedgerProps {
  items: any[];
  payingFineId: string | null;
  canUpdateBorrow: boolean;
  onRefresh: () => void;
  onPayCash: (recordId: string) => void;
  onOpenQr: (item: any) => void;
}

export interface PendingPaymentOrdersProps {
  items: PendingPaymentOrder[];
  loading: boolean;
  confirmingCode: string | null;
  canUpdateBorrow: boolean;
  onRefresh: () => void;
  onConfirm: (orderCode: string) => void;
}
