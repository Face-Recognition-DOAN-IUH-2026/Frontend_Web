export interface OverdueGuideModalProps {
  open: boolean;
  onClose: () => void;
  bookTitle?: string;
  fineAmount?: number;
  daysOverdue?: number;
}
