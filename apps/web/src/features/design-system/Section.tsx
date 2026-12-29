import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Box component="section" id={id} aria-labelledby={`${id}-title`} sx={{ scrollMarginTop: 24 }}>
      <Typography id={`${id}-title`} variant="h2">
        {title}
      </Typography>
      {description ? (
        <Typography sx={{ mt: 1, color: "text.secondary", maxWidth: "42rem" }}>
          {description}
        </Typography>
      ) : null}
      <Box sx={{ mt: 3 }}>{children}</Box>
    </Box>
  );
}

/** Cards in columns that drop to one on narrow screens without overflowing. */
export function Grid({ min = 220, children }: { min?: number; children: ReactNode }) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))`,
      }}
    >
      {children}
    </Box>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>{children}</Box>
  );
}
