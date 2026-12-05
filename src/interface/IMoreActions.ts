import type { ReactNode } from "react";

export interface LibIuhRowAction {
  key: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  hidden?: boolean;
  danger?: boolean;
}
