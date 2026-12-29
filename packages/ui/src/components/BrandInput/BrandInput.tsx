import TextField, { type TextFieldProps } from "@mui/material/TextField";
import type { ReactNode } from "react";

export type BrandInputType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "search"
  | "date"
  | "time"
  | "datetime-local"
  | "month"
  | "week";

export type BrandInputProps = Omit<
  TextFieldProps,
  | "variant"
  | "label"
  | "type"
  | "select"
  | "multiline"
  | "rows"
  | "minRows"
  | "maxRows"
  | "children"
> & {
  /** Required so every field has an accessible name. */
  label: ReactNode;
  type?: BrandInputType;
  /** When set, the field shows its error state and this text replaces `helperText`. */
  errorMessage?: string;
};

// These draw their own placeholder, which would sit on top of an unshrunk label.
const typesWithNativeHint: ReadonlySet<BrandInputType> = new Set([
  "date",
  "time",
  "datetime-local",
  "month",
  "week",
]);

export function BrandInput({
  type = "text",
  errorMessage,
  error = false,
  helperText,
  slotProps,
  ...props
}: BrandInputProps) {
  return (
    <TextField
      {...props}
      type={type}
      error={error || Boolean(errorMessage)}
      helperText={errorMessage || helperText}
      slotProps={{
        ...slotProps,
        ...(typesWithNativeHint.has(type) && { inputLabel: { shrink: true } }),
      }}
    />
  );
}
