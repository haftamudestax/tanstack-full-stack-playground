/**
 * The official brand values. This object is the only place they are written down;
 * every other export references it, and no other package may redefine them.
 */
export const designTokens = {
  color: {
    brand: "#D99B16",
    brandAccent: "#F7B733",
    brandDark: "#9F6D0C",
    brandSoft: "#FFF0CC",

    black: "#171717",
    white: "#FFFFFF",

    background: "#FFFAF0",
    surface: "#FFFFFF",
    surfaceAlt: "#FFF4D9",

    border: "#F1E5CA",

    text: "#171717",
    textSecondary: "#625943",

    success: "#D99B16",
    warning: "#D97706",
    error: "#C2410C",
    info: "#9F6D0C",
  },

  radius: {
    small: 8,
    medium: 12,
    large: 20,
    pill: 999,
  },

  spacing: {
    unit: 8,
  },

  shadow: {
    card: "0 8px 30px rgba(55, 42, 16, 0.08)",
    elevated: "0 16px 48px rgba(55, 42, 16, 0.14)",
  },
} as const;

export type DesignTokens = typeof designTokens;
