import TextField, { type TextFieldProps } from "@mui/material/TextField";

export type BrandInputType =
  "text" | "email" | "password" | "number" | "tel" | "url" | "search" | "date";

export interface BrandInputProps extends Omit<
  TextFieldProps,
  "label" | "type" | "error" | "helperText"
> {
  label: TextFieldProps["label"];
  type?: BrandInputType;
  errorMessage?: string | undefined;
  helperText?: TextFieldProps["helperText"];
}

export function BrandInput({
  label,
  type = "text",
  errorMessage,
  helperText,
  ...props
}: BrandInputProps) {
  return (
    <TextField
      {...props}
      label={label}
      type={type}
      error={Boolean(errorMessage)}
      helperText={errorMessage ?? helperText}
      variant="outlined"
    />
  );
}
