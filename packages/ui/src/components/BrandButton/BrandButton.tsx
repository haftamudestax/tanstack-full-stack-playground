import Button, { type ButtonProps } from "@mui/material/Button";

export type BrandButtonProps = Omit<ButtonProps, "variant" | "color"> & {
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "secondary";
};

/** `loading` shows a spinner and blocks clicks while keeping the button's accessible name. */
export function BrandButton({
  variant = "contained",
  color = "primary",
  loading = false,
  ...props
}: BrandButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      color={color}
      loading={loading}
      aria-busy={loading || undefined}
    />
  );
}
