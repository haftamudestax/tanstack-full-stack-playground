import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Typography sx={{ mb: 3 }}>This page does not exist or has moved.</Typography>
      <Button component={Link} to="/" variant="contained">
        Go home
      </Button>
    </Container>
  );
}
