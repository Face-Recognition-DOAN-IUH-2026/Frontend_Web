import type React from "react";
import type { FineBracket } from "@/interface/Ireturn";

import type { BookInfo, BookWithStats } from "./Ibooks";

export interface BorrowRecord {
  id: string;
  patron_id: string;
  book_id: string;
  copy_id: string | null;
  borrow_at: string;
  due_at: string;
  return_at: string | null;
  shelf_location: string | null;
  status: string;
  note?: string | null;
  returned_by_user_id?: string | null;
  returned_by_email?: string | null;
  return_method?: string | null;
  slip_id?: string | null;
  fine_amount?: number;
  fine_paid?: boolean;
  damage_fee?: number;
  total_due?: number;
  payment_method?: string | null;
  payment_ref?: string | null;
  paid_at?: string | null;
  renewal_count?: number;
  return_condition?: string | null;
  book?: import("./Ibooks").BookInfo | null;
  copy?: import("./Ibooks").BookCopy | null;
}

export interface StaffPatronSummary {
  id: string;
  full_name: string | null;
  student_code: string;
  email: string | null;
  card_number: string | null;
  current_status: string | null;
}

export type BorrowSlipEffectiveStatus = "active" | "returned" | "overdue";

export interface BorrowSlipListItem {
  id: string;
  slip_code: string;
  patron_id: string;
  borrow_at: string;
  due_at: string;
  status: string;
  effective_status: BorrowSlipEffectiveStatus;
  created_by_email?: string | null;
  total_items: number;
  unreturned_count: number;
  overdue_count: number;
  note?: string | null;
  created_at?: string;
  updated_at?: string;
  patron: StaffPatronSummary;
}

export interface BorrowSlipListResponse {
  items: BorrowSlipListItem[];
  total: number;
  counts: {
    all: number;
    active: number;
    returned: number;
    overdue: number;
  };
}

export interface BorrowSlipDetailResponse {
  slip: Omit<BorrowSlipListItem, "patron">;
  patron: StaffPatronSummary;
  records: BorrowRecord[];
}

export type TrustLevel = "good" | "warning" | "restricted";

export interface TrustFactor {
  code: string;
  label: string;
  delta: number;
  detail: string;
}

export interface PatronTrustAssessment {
  trust_score: number;
  trust_level: TrustLevel;
  trust_label: string;
  enabled: boolean;
  good_threshold: number;
  warning_threshold: number;
  recommended_max_books: number;
  configured_max_books: number;
  reminder_days_before: number;
  requires_extra_confirmation: boolean;
  stats: {
    total_returned: number;
    late_returned: number;
    late_rate_pct: number;
    consecutive_on_time: number;
    active_borrows: number;
    overdue_borrows: number;
    due_soon_borrows: number;
  };
  factors: TrustFactor[];
}

export interface StaffPatronActiveBorrowsResponse {
  patron: StaffPatronSummary;
  inside?: boolean;
  records: BorrowRecord[];
  total: number;
  overdue_count: number;
  trust_assessment?: PatronTrustAssessment;
}

export interface StaffActiveBorrowerSummary {
  patron: StaffPatronSummary;
  total_borrowed: number;
  overdue_count: number;
  latest_borrow_at: string;
  nearest_due_at: string;
}

export interface StaffActiveBorrowersResponse {
  items: StaffActiveBorrowerSummary[];
  total: number;
}

export interface BorrowResponse {
  status: string;
  message: string;
  condition_warning?: string | null;
  record: BorrowRecord | null;
  book: import("./Ibooks").BookInfo | null;
}

export interface ReturnResponse {
  status: string;
  message: string;
  record: BorrowRecord | null;
  note?: string | null;
}

export interface StaffReturnRequest {
  barcode: string;
  note?: string | null;
  condition?: import("./Ibooks").CopyCondition | string | null;
  is_paid_immediately?: boolean;
  payment_method?: "cash" | "qr_code";
}

export interface FineLedgerItem {
  record_id: string;
  patron: { id: string; full_name: string | null; student_code: string | null };
  book: { title: string; isbn: string } | null;
  barcode: string | null;
  overdue_fine: number;
  damage_fee: number;
  total: number;
  return_at: string | null;
}

export interface ConditionAttentionItem {
  copy_id: string;
  barcode: string;
  condition: string;
  status: string | null;
  shelf_location: string | null;
  book: { id: string; title: string; isbn: string } | null;
  recommendation: { action: "repair" | "review" | "dispose"; label: string; reason: string };
}

export interface ConditionAttentionReport {
  summary: { minor_damage: number; major_damage: number; lost: number; maintenance: number; disposed: number; total: number };
  items: ConditionAttentionItem[];
}

export interface PatronFineItem {
  record_id: string;
  book: { title: string; isbn: string } | null;
  barcode: string | null;
  overdue_fine: number;
  damage_fee: number;
  total: number;
  return_at: string | null;
  payment_method?: string | null;
  payment_ref?: string | null;
}

export interface ConditionDistribution {
  conditions: Record<string, number>;
  statuses: Record<string, number>;
  total_copies: number;
}

export interface PatronFineItem {
  record_id: string;
  book: { title: string; isbn: string } | null;
  barcode: string | null;
  overdue_fine: number;
  damage_fee: number;
  total: number;
  return_at: string | null;
}

export interface PayFinesResponse {
  ok: boolean;
  paid: Array<{ record_id: string; payment_ref: string | null; already_paid: boolean }>;
  activated: string[];
}

export interface CreatePaymentOrderRequest {
  patron_id?: string;
  record_ids: string[];
  payment_method?: "vietqr" | "sepay" | "payos" | "vnpay";
}

export interface PaymentOrderResponse {
  id: string;
  orderCode: string;
  patronId: string;
  amount: number;
  status: "pending" | "completed" | "expired" | "cancelled";
  paymentMethod: "vietqr" | "sepay" | "payos" | "vnpay" | "cash";
  qrUrl: string | null;
  qrData: string | null;
  expiresAt: string;
  recordIds: string[];
  bankCode?: string;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  transferContent?: string;
}

export interface PaymentOrderStatusResponse {
  orderCode: string;
  status: "pending" | "completed" | "expired" | "cancelled";
  amount: number;
  paymentMethod: "vietqr" | "payos" | "vnpay" | "cash";
  paidAt: string | null;
  expiresAt: string;
  recordIds: string[];
}

export interface PendingPaymentOrder {
  orderCode: string;
  patronId: string;
  amount: number;
  status: "pending" | "expired";
  paymentMethod: "vietqr" | "payos" | "vnpay" | "cash";
  recordIds: string[];
  expiresAt: string;
  createdAt: string;
  patron: { id: string; full_name: string | null; student_code: string | null };
}

export interface ReconcilePaymentOrder {
  orderCode: string;
  patronId: string;
  amount: number;
  status: "reconcile_needed" | "refunded";
  paymentMethod: string;
  recordIds: string[];
  reconcileReason: string | null;
  reconcileAmount: number | null;
  alreadyPaidRecordIds: string[];
  settledRecordIds: string[];
  paidAt: string | null;
  reconcileAckBy: string | null;
  reconcileAckAt: string | null;
  createdAt: string;
}

export interface ReconcileOrdersResponse {
  items: ReconcilePaymentOrder[];
  total: number;
  page: number;
  pageSize: number;
}

export interface BorrowSlipItem {
  barcode: string;
  isbn?: string;
}

export interface CreateBorrowSlipRequest {
  patron_id: string;
  items: BorrowSlipItem[];
  note?: string | null;
}

export interface BorrowSlip {
  id: string;
  patron_id: string;
  borrow_at: string;
  due_at: string;
  status: string;
  created_by_user_id?: string;
  created_by_email?: string;
  total_items: number;
  note?: string | null;
  created_at: string;
  updated_at: string;
  records?: BorrowRecord[];
}

export interface CreateBorrowSlipResponse {
  status: string;
  message: string;
  slip?: BorrowSlip;
  records?: BorrowRecord[];
}

export interface LookupBorrowSlipRequest {
  patron_id: string;
  items: BorrowSlipItem[];
}

export interface LookupBorrowSlipItem {
  barcode: string;
  isbn?: string;
  can_borrow: boolean;
  reason: string | null;
  book: BookWithStats | null;
  copy: {
    id: string;
    book_id: string;
    barcode: string;
    is_available: boolean;
    shelf_location: string | null;
    condition?: string | null;
    status?: string | null;
  } | null;
}

export interface LookupBorrowSlipResponse {
  can_create: boolean;
  patron: { id: string; full_name: string | null; student_code: string; email: string | null };
  items: LookupBorrowSlipItem[];
  errors: string[];
  total_items: number;
  available_items: number;
  trust_assessment?: PatronTrustAssessment;
}

export interface ConfirmBorrowSlipRequest {
  patron_id: string;
  items: {
    barcode: string;
    isbn?: string;
    book_id: string;
    copy_id: string;
  }[];
  note?: string | null;
  extra_confirmed?: boolean;
}

export interface FinanceStats {
  collected_total: number;
  by_method: {
    cash: number;
    qr: number;
    qr_code?: number;
  };
  outstanding_total: number;
  paid_count: number;
  unpaid_count: number;
  monthly: Array<{
    month: string;
    collected: number;
    outstanding_snapshot: number;
  }>;
}

export interface InventoryStats {
  books_total: number;
  copies_total: number;
  copies_by_status: Record<string, number>;
  copies_by_condition: Record<string, number>;
  categories: Array<{
    name: string;
    count: number;
  }>;
  price_coverage: {
    priced: number;
    unpriced: number;
  };
  imports_last_30d: number;
}

export interface LibraryReportStats {
  period: { from: string; to: string };
  circulation: {
    borrows_in_period: number;
    returns_in_period: number;
    active_borrows: number;
    overdue_borrows: number;
    overdue_rate_pct: number;
  };
  inventory_movement: {
    imports_in_period: number;
    damaged_count: number;
    lost_count: number;
    disposed_count: number;
    maintenance_count: number;
  };
  top_borrowed_books: Array<{ book_id: string; title: string; author: string; borrow_count: number }>;
  least_borrowed_books: Array<{ book_id: string; title: string; author: string; borrow_count: number }>;
  patron_borrows: Array<{ patron_id: string; borrow_count: number; overdue_count: number }>;
}

export interface QuickSearchCopy {
  id: string;
  book_id: string;
  barcode: string;
  is_available: boolean;
  shelf_location: string | null;
  condition: string;
  status: string;
  book: {
    id: string;
    isbn: string;
    title: string;
    author: string | null;
    shelf_location: string | null;
  } | null;
}

export interface BorrowCartItem {
  barcode: string;
  isbn: string;
  loading: boolean;
  can_borrow: boolean;
  reason?: string | null;
  book?: BookInfo | null;
  copy_id?: string | null;
  book_id?: string | null;
  copy_barcode?: string | null;
  shelf_location?: string | null;
  condition?: string | null;
  status?: string | null;
}

export interface BorrowStepPatronProps {
  faceOnly?: boolean;
  patronCode: string;
  setPatronCode: (val: string) => void;
  patronId: string | null;
  patronName: string;
  activeCount: number;
  overdueCount: number;
  borrowConfig: {
    max_borrow_books: number;
    max_borrow_days?: number;
    fine?: {
      fine_brackets?: Array<{ from: number; to: number | null; amount: number }>;
      fine_per_day?: number;
    } | null;
  };
  remaining: number;
  canBorrow: boolean;
  faceVerifyDisabled: boolean;
  handleLookupAndOpenCamera: () => void;
  startWebcam: () => void;
  stopWebcam: () => void;
  handleFaceVerify: () => void;
  setOverdueGuideOpen: (open: boolean) => void;
  setCurrentStep: (step: number) => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  cameraStarted: boolean;
  cameraLoading: boolean;
  cameraReady: boolean;
  cameraError: string;
  faceScanning: boolean;
}

export interface SelectBookCopyModalProps {
  open: boolean;
  isbn: string | null;
  onSelectCopy: (copyBarcode: string) => void;
  onClose: () => void;
}

export interface BorrowStepScanBooksProps {
  manualIsbn: string;
  setManualIsbn: (val: string) => void;
  isLookingUpBook: boolean;
  cartItems: BorrowCartItem[];
  remaining: number;
  handleAddBookToCart: (code: string) => void;
  handleRemoveFromCart: (barcode: string) => void;
  setWebcamScannerOpen: (open: boolean) => void;
  setIpScannerOpen: (open: boolean) => void;
  borrowCamUrl: string | null;
  setCurrentStep: (step: number) => void;
  patronCode: string;
}

export interface BorrowStepConfirmProps {
  patronName: string;
  patronCode: string;
  borrowDateStr: string;
  dueDateStr: string;
  cartItems: BorrowCartItem[];
  creatingSlip: boolean;
  handleConfirmBorrowSlip: () => void;
  setCurrentStep: (step: number) => void;
  finePerDay?: number;
  fineBrackets?: FineBracket[];
  maxBorrowDays?: number;
  trustAssessment?: PatronTrustAssessment | null;
  extraConfirmed?: boolean;
  setExtraConfirmed?: (checked: boolean) => void;
}

export interface BorrowStepSuccessProps {
  slipSuccess: { message: string; count: number };
  patronName: string;
  patronCode: string;
  dueDateStr: string;
  handleClearSession: () => void;
  onPrintReceipt: () => void;
  hideSecondaryActions?: boolean;
}

export interface SlipReceiptItem {
  title: string;
  barcode: string;
  author?: string | null;
}

export interface BorrowSlipReceiptProps {
  open: boolean;
  patronName: string;
  patronCode: string;
  borrowDateStr: string;
  dueDateStr: string;
  items: SlipReceiptItem[];
  onClose: () => void;
}

export interface ScannedBorrowItem {
  barcode: string;
  isbn: string;
  loading: boolean;
  can_borrow: boolean;
  reason: string | null;
  book: BookWithStats | null;
  copy_id: string | null;
  book_id: string | null;
  copy_barcode: string | null;
}

export interface BorrowIPCameraDialogProps {
  open: boolean;
  patronId: string;
  patronName: string;
  maxItems?: number;
  cameraUrl: string;
  initialItems?: BorrowCartItem[];
  onClose: () => void;
  onSuccess: (result: { message: string; count: number; items: SlipReceiptItem[] }) => void;
}

export interface BorrowScannerDialogScannedBorrowItem {
  barcode: string;
  isbn: string;
  loading: boolean;
  can_borrow: boolean;
  reason: string | null;
  book: BookWithStats | null;
  copy_id: string | null;
  book_id: string | null;
  copy_barcode: string | null;
  condition?: string | null;
  copy_status?: string | null;
}
