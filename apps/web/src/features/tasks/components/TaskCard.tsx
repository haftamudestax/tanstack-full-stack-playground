import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandCard } from "@playground/ui";
import { Link } from "@tanstack/react-router";

import type { Task, TaskStatus } from "../task.types";

interface TaskCardProps {
  task: Task;
}

const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    color: "default" | "warning" | "primary";
  }
> = {
  open: {
    label: "Open",
    color: "default",
  },
  in_progress: {
    label: "In Progress",
    color: "warning",
  },
  completed: {
    label: "Completed",
    color: "primary",
  },
};

function formatDate(value: Date | string | null): string {
  if (!value) {
    return "Not scheduled";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function TaskCard({ task }: TaskCardProps) {
  const status = statusConfig[task.status];

  return (
    <BrandCard
      fullWidth
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        transition: "border-color 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: 2,
        },
      }}
    >
      <Stack spacing={2}>
        {/* Task heading and status */}
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "flex-start",
            spacing: 1.5,
          }}
        >
          <Link
            to="/tasks/$taskId"
            params={{ taskId: task.id }}
            style={{
              flex: 1,
              minWidth: 0,
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                overflowWrap: "anywhere",
                transition: "color 150ms ease",
                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              {task.title}
            </Typography>
          </Link>

          <Chip
            size="small"
            label={status.label}
            color={status.color}
            variant="outlined"
            aria-label={`Task status: ${status.label}`}
            sx={{
              flexShrink: 0,
              fontWeight: 600,
            }}
          />
        </Stack>

        {/* Task description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflowWrap: "anywhere",
            lineHeight: 1.7,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "5.1em",
          }}
        >
          {task.description || "No description provided."}
        </Typography>

        {/* Task dates */}
        <Stack
          spacing={1}
          sx={{
            pt: 1.5,
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Due date
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "text.primary",
                fontWeight: 600,
              }}
            >
              {formatDate(task.dueAt)}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Created
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {formatDate(task.createdAt)}
            </Typography>
          </Stack>
        </Stack>

        {/* Task details navigation */}
        <Link
          to="/tasks/$taskId"
          params={{ taskId: task.id }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: "6px",
            color: "var(--mui-palette-primary-main)",
            fontSize: "0.875rem",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          <Typography
            component="span"
            variant="body2"

            sx={{
              fontWeight: 700,
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            View details
          </Typography>

          <span aria-hidden="true">→</span>
        </Link>
      </Stack>
    </BrandCard>
  );
}
