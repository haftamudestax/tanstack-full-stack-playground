import type { Components, Theme } from "@mui/material/styles";

/** The one focus indicator used by every keyboard-focusable control. */
const focusRing = (theme: Theme) => ({
  outline: `3px solid ${theme.palette.primary.dark}`,
  outlineOffset: 2,
});

export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      "a:focus-visible": focusRing(theme),
    }),
  },
  MuiButtonBase: {
    styleOverrides: {
      root: ({ theme }) => ({
        "&.Mui-focusVisible": focusRing(theme),
      }),
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: theme.radius.pill,
        paddingInline: theme.spacing(2.5),
        minHeight: theme.spacing(5),
        "&:active:not(.Mui-disabled)": { transform: "translateY(1px)" },
        variants: [
          { props: { size: "small" }, style: { minHeight: theme.spacing(4) } },
          {
            props: { size: "large" },
            style: {
              minHeight: theme.spacing(6),
              paddingInline: theme.spacing(3.5),
              fontSize: theme.typography.body1.fontSize,
            },
          },
          {
            props: { variant: "contained", color: "primary" },
            style: {
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
                color: theme.palette.common.white,
              },
            },
          },
          // Outlined and text labels stay dark for contrast; the border or underline
          // carries the brand (primary) or accent (secondary) color.
          {
            props: { variant: "outlined", color: "primary" },
            style: {
              color: theme.palette.text.primary,
              border: `2px solid ${theme.palette.primary.main}`,
              "&:hover": {
                borderColor: theme.palette.primary.dark,
                backgroundColor: theme.palette.background.soft,
              },
            },
          },
          {
            props: { variant: "outlined", color: "secondary" },
            style: {
              color: theme.palette.text.primary,
              border: `2px solid ${theme.palette.secondary.main}`,
              "&:hover": {
                borderColor: theme.palette.secondary.dark,
                backgroundColor: theme.palette.background.surfaceAlt,
              },
            },
          },
          {
            props: { variant: "text", color: "primary" },
            style: {
              color: theme.palette.text.primary,
              textDecoration: "underline",
              textDecorationColor: theme.palette.primary.main,
              textDecorationThickness: 3,
              textUnderlineOffset: 5,
              "&:hover": { backgroundColor: theme.palette.background.soft },
            },
          },
          {
            props: { variant: "text", color: "secondary" },
            style: {
              color: theme.palette.text.primary,
              textDecoration: "underline",
              textDecorationColor: theme.palette.secondary.main,
              textDecorationThickness: 3,
              textUnderlineOffset: 5,
              "&:hover": { backgroundColor: theme.palette.background.surfaceAlt },
            },
          },
          {
            props: { variant: "outlined", disabled: true },
            style: {
              "&.Mui-disabled": {
                color: theme.palette.action.disabled,
                borderColor: theme.palette.action.disabledBackground,
              },
            },
          },
          {
            props: { variant: "text", disabled: true },
            style: {
              "&.Mui-disabled": {
                color: theme.palette.action.disabled,
                textDecorationColor: theme.palette.action.disabledBackground,
              },
            },
          },
        ],
      }),
    },
  },
  MuiTextField: {
    defaultProps: { variant: "outlined" },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: theme.radius.medium,
        backgroundColor: theme.palette.background.paper,
        // The resting outline is darker than `divider` so the field edge stays visible.
        "& .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.text.secondary },
        "&:hover:not(.Mui-disabled):not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.text.primary,
        },
        "&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.primary.dark,
          borderWidth: 2,
        },
        "&.Mui-error .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.error.main },
        "&.Mui-disabled": { backgroundColor: theme.palette.background.default },
        "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.action.disabledBackground,
        },
      }),
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        "&.Mui-focused:not(.Mui-error)": { color: theme.palette.text.primary },
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: { backgroundImage: "none" },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: theme.radius.large,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: theme.shadows[1],
      }),
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: theme.spacing(3),
        "&:last-child": { paddingBottom: theme.spacing(3) },
      }),
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: theme.radius.large,
        boxShadow: theme.shadows[24],
        variants: [{ props: { fullScreen: true }, style: { borderRadius: 0 } }],
      }),
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({ ...theme.typography.h5, padding: theme.spacing(3, 3, 1) }),
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: ({ theme }) => ({ padding: theme.spacing(1, 3, 2) }),
    },
  },
  MuiDialogActions: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: theme.spacing(2, 3, 3),
        gap: theme.spacing(1),
        flexWrap: "wrap",
        "& > :not(style) ~ :not(style)": { marginLeft: 0 },
      }),
    },
  },
  MuiLinearProgress: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: theme.spacing(1),
        borderRadius: theme.radius.pill,
        backgroundColor: theme.palette.background.soft,
      }),
      bar: ({ theme }) => ({ borderRadius: theme.radius.pill }),
    },
  },
  MuiCircularProgress: {
    defaultProps: { thickness: 4.5 },
    styleOverrides: {
      circle: { strokeLinecap: "round" },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: ({ theme }) => ({
        ...theme.typography.caption,
        borderRadius: theme.radius.small,
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
      }),
      arrow: ({ theme }) => ({ color: theme.palette.common.black }),
    },
  },
  MuiAppBar: {
    defaultProps: { elevation: 0, color: "default" },
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        borderColor: theme.palette.divider,
      }),
    },
  },
  MuiPopover: {
    styleOverrides: {
      root: ({ theme }) => ({ zIndex: theme.zIndex.popover }),
    },
  },
  MuiSnackbar: {
    defaultProps: { anchorOrigin: { vertical: "bottom", horizontal: "center" } },
    styleOverrides: {
      root: ({ theme }) => ({
        "& .MuiSnackbarContent-root": {
          borderRadius: theme.radius.medium,
          backgroundColor: theme.palette.common.black,
          color: theme.palette.common.white,
          boxShadow: theme.shadows[4],
        },
      }),
    },
  },
};
