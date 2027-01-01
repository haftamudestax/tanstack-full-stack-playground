import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { BrandCard } from "@playground/ui";

export interface TaskSummaryData {
  total: number;
  open: number;
  inProgress: number;
  completed: number;
}

interface TaskSummaryProps {
  summary: TaskSummaryData;
}

export function TaskSummary({ summary }: TaskSummaryProps) {
  const items = [
    {
      label: "Total Tasks",
      value: summary.total,
      description: "All your tasks",
    },
    {
      label: "Open Tasks",
      value: summary.open,
      description: "Waiting to be started",
    },
    {
      label: "In Progress",
      value: summary.inProgress,
      description: "Currently underway",
    },
    {
      label: "Completed",
      value: summary.completed,
      description: "Successfully finished",
    },
  ];

  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid key={item.label} size={{ xs: 12, sm: 6, lg: 3 }}>
          <BrandCard fullWidth variant="outlined">
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontWeight: 500,
              }}
            >
              {item.label}
            </Typography>

            <Typography variant="h3" component="p" sx={{ mt: 1, fontWeight: 700 }}>
              {item.value}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {item.description}
            </Typography>
          </BrandCard>
        </Grid>
      ))}
    </Grid>
  );
}
