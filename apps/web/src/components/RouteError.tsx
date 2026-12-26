import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";

import { reportLovableError } from "@/lib/lovable-error-reporting";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        This page didn't load
      </Typography>
      <Typography sx={{ mb: 3 }}>Something went wrong. Try again in a moment.</Typography>
      <Button
        variant="contained"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </Container>
  );
}
