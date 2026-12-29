import TextField, { type TextFieldProps } from "@mui/material/TextField";
import type { ReactNode } from "react";

export type BrandTextAreaProps = Omit<
  TextFieldProps,
  "variant" | "label" | "type" | "select" | "multiline" | "rows" | "children"
> & {
  /** Required so every field has an accessible name. */
  label: ReactNode;
  /** When set, the field shows its error state and this text replaces `helperText`. */
  errorMessage?: string;
};

export function BrandTextArea({
  errorMessage,
  error = false,
  helperText,
  minRows = 3,
  ...props
}: BrandTextAreaProps) {
  return (
    <TextField
      {...props}
      multiline
      minRows={minRows}
      error={error || Boolean(errorMessage)}
      helperText={errorMessage || helperText}
    />
  );
}
