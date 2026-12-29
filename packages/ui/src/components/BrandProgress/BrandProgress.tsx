import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import { useId, type ReactNode } from "react";

export type BrandProgressProps = {
  variant?: "linear" | "circular";
  /** 0-100. Give a value for determinate progress; leave it out for indeterminate. */
  value?: number;
  /** Visible label, also used as the accessible name. */
  label?: ReactNode;
  /** Accessible name when there is no visible label. */
  "aria-label"?: string;
  /** Show the rounded percentage (determinate only). */
  showPercentage?: boolean;
  /** Semantic color from the theme. */
  color?: "primary" | "success" | "warning" | "error" | "info";
  /** Diameter of the circular variant in pixels. */
  size?: number;
};

export function BrandProgress({
  variant = "linear",
  value,
  label,
  "aria-label": ariaLabel = "Progress",
  showPercentage = false,
  color = "primary",
  size = 48,
}: BrandProgressProps) {
  const labelId = useId();
  const determinate = value !== undefined;
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, value ?? 0)) : 0;

  const indicatorProps = {
    color,
    variant: determinate ? ("determinate" as const) : ("indeterminate" as const),
    ...(determinate && { value: percent }),
    ...(label ? { "aria-labelledby": labelId } : { "aria-label": ariaLabel }),
  };

  const percentage =
    determinate && showPercentage ? (
      <Typography variant="body2" component="span" sx={{ color: "text.secondary" }}>
        {Math.round(percent)}%
      </Typography>
    ) : null;

  const labelText = label ? (
    <Typography variant="subtitle2" component="span" id={labelId}>
      {label}
    </Typography>
  ) : null;

  if (variant === "circular") {
    return (
      <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
        <CircularProgress {...indicatorProps} size={size} />
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {labelText}
          {percentage}
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%" }}>
      {labelText || percentage ? (
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mb: 1 }}>
          {labelText ?? <span />}
          {percentage}
        </Box>
      ) : null}
      <LinearProgress {...indicatorProps} />
    </Box>
  );
}
