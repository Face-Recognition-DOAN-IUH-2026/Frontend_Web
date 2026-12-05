import type { ToastSeverity, ToastFn } from "@/lib/toast-context";

export interface UseHoldOptions {
  onHoldComplete: () => void;
  duration?: number;
}

export interface UseUndoOptions<T> {
  onConfirm: (item: T) => void | Promise<void>;
  undoDuration?: number;
}

export interface ToastState {
  id: number;
  message: string;
  severity: ToastSeverity;
}

export interface ToastContextValue {
  toast: ToastFn;
}

export interface HoldButtonProps {
  onHoldComplete: () => void;
  duration?: number;
  children: React.ReactNode;
  disabled?: boolean;
  color?: "primary" | "success" | "error" | "warning";
}

export interface UndoSnackbarProps {
  open: boolean;
  message: string;
  countdown: number;
  onUndo: () => void;
  onClose?: () => void;
}
