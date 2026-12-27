import Card, { type CardProps } from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import type { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import type { ElementType, ReactNode } from "react";

export type BrandCardVariant = "default" | "outlined" | "elevated" | "soft";
export type BrandCardSize = "small" | "medium" | "large";

export type BrandCardProps = Omit<CardProps, "variant" | "title" | "elevation"> & {
  variant?: BrandCardVariant;
  size?: BrandCardSize;
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Heading element for the title, so it fits the page outline. */
  titleComponent?: ElementType;
  /** Buttons or links shown below the content. */
  actions?: ReactNode;
  /** Inner padding in spacing units (8px each). Defaults to the padding for `size`. */
  padding?: number;
  /** Cards are only as wide as their content unless this is set. */
  fullWidth?: boolean;
};

// Responsive padding in spacing units: mobile first, then from `sm` up.
const sizePadding: Record<BrandCardSize, { xs: number; sm: number }> = {
  small: { xs: 2, sm: 2 },
  medium: { xs: 2, sm: 3 },
  large: { xs: 3, sm: 4 },
};

const variantStyles: Record<BrandCardVariant, (theme: Theme) => object> = {
  default: () => ({}),
  outlined: () => ({ boxShadow: "none" }),
  elevated: (theme) => ({ boxShadow: theme.shadows[4], borderColor: "transparent" }),
  soft: (theme) => ({
    boxShadow: "none",
    borderColor: "transparent",
    backgroundColor: theme.palette.background.surfaceAlt,
  }),
};

export function BrandCard({
  variant = "default",
  size = "medium",
  title,
  subtitle,
  titleComponent = "h3",
  actions,
  padding,
  fullWidth = false,
  children,
  sx,
  ...props
}: BrandCardProps) {
  const inset = padding === undefined ? sizePadding[size] : { xs: padding, sm: padding };
  const insetX = { px: inset };

  return (
    <Card
      {...props}
      data-variant={variant}
      data-size={size}
      sx={[
        {
          display: "flex",
          flexDirection: "column",
          width: fullWidth ? "100%" : "fit-content",
          maxWidth: "100%",
          minWidth: 0,
        },
        variantStyles[variant],
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <CardContent
        sx={{
          flexGrow: 1,
          p: inset,
          "&:last-child": { pb: inset },
        }}
      >
        {title ? (
          <Typography variant={size === "large" ? "h4" : "h6"} component={titleComponent}>
            {title}
          </Typography>
        ) : null}
        {subtitle ? (
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            {subtitle}
          </Typography>
        ) : null}
        {children ? (
          <Typography component="div" sx={{ mt: title || subtitle ? 2 : 0 }}>
            {children}
          </Typography>
        ) : null}
      </CardContent>
      {actions ? (
        <CardActions disableSpacing sx={{ ...insetX, pt: 0, pb: inset, gap: 1, flexWrap: "wrap" }}>
          {actions}
        </CardActions>
      ) : null}
    </Card>
  );
}
