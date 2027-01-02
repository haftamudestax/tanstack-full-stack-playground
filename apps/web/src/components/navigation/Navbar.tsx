import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link, useRouteContext } from "@tanstack/react-router";

import { BrandButton } from "@playground/ui";
import { signOut } from "@/features/auth/auth.functions";

export function Navbar() {
  const { authUser } = useRouteContext({ from: "__root__" });
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    setError(null);

    try {
      await signOut();

      // Reload so the root route fetches the updated authentication state.
      window.location.assign("/");
    } catch {
      setError("Unable to sign out. Please try again.");
      setIsSigningOut(false);
    }
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      color="transparent"
      sx={{
        backgroundColor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 72,
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            component={Link}
            to="/"
            variant="h6"
            sx={{
              color: "text.primary",
              fontWeight: 800,
              textDecoration: "none",
              letterSpacing: "-0.5px",
              whiteSpace: "nowrap",
            }}
          >
            TanStack Playground
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 2 },
            }}
          >
            {authUser ? (
              <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Link
                  to="/tasks"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 20px",
                    borderRadius: "8px",
                    backgroundColor: "#D99B16",
                    color: "#171717",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  All Tasks
                </Link>
                {/* <Link
                  to="/tasks/new"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "8px 20px",
                    borderRadius: "8px",
                    backgroundColor: "#D99B16",
                    color: "#171717",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  Create Task
                </Link> */}

                <BrandButton
                  variant="outlined"
                  color="primary"
                  size="medium"
                  onClick={handleSignOut}
                  loading={isSigningOut}
                  disabled={isSigningOut}
                >
                  Sign out
                </BrandButton>
              </Stack>
            ) : (
              <>
                <BrandButton
                  component="a"
                  href="/auth/sign-in"
                  variant="outlined"
                  color="primary"
                  size="medium"
                >
                  Sign in
                </BrandButton>

                <BrandButton
                  component="a"
                  href="/auth/sign-up"
                  variant="contained"
                  color="primary"
                  size="medium"
                >
                  Sign up
                </BrandButton>
              </>
            )}
          </Box>
        </Toolbar>

        {error && (
          <Typography color="error" variant="body2" sx={{ pb: 1 }} role="alert">
            {error}
          </Typography>
        )}
      </Container>
    </AppBar>
  );
}
