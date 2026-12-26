import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { useState, type ReactNode } from "react";

import { theme } from "../theme/theme";

export function UiProvider({ children }: { children: ReactNode }) {
  // One Emotion cache per rendered app, so server requests never share styles.
  const [emotionCache] = useState(() => createCache({ key: "css" }));

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
