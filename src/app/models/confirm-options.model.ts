export interface ConfirmOptions {
  message: string;
  header?: string;
  icon?: string;
  acceptLabel?: string;
  /** Red accept button (use for destructive actions). */
  danger?: boolean;
}
