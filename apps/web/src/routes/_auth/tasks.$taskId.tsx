import { useState } from "react";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { BrandButton, BrandModal } from "@playground/ui";

import { TaskEditForm } from "@/features/tasks/components/TaskEditForm";
import type { TaskStatus } from "@/features/tasks/task.types";

import { useTask } from "@/hooks/useTask";
import { useDeleteTask, useUpdateTask } from "@/hooks/useTaskMutations";

export const Route = createFileRoute("/_auth/tasks/$taskId")({
  component: TaskDetailPage,
});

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
    month: "long",
    day: "numeric",
  }).format(date);
}

function TaskDetailPage() {
  const { taskId } = Route.useParams();
  const navigate = useNavigate();

  const taskQuery = useTask(taskId);
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const task = taskQuery.data;

  async function handleStatusChange(status: TaskStatus) {
    if (!task || status === task.status || updateTaskMutation.isPending) {
      return;
    }

    setActionError(null);

    try {
      await updateTaskMutation.mutateAsync({
        id: task.id,
        status,
      });
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Unable to update the task status.");
    }
  }

  async function handleDelete() {
    if (!task || deleteTaskMutation.isPending) {
      return;
    }

    setActionError(null);

    try {
      await deleteTaskMutation.mutateAsync(task.id);

      setDeleteOpen(false);

      await navigate({
        to: "/tasks",
      });
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Unable to delete this task.");
    }
  }

  // Loading state
  if (taskQuery.isPending) {
    return (
      <Box
        sx={{
          minHeight: "50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress aria-label="Loading task details" />
      </Box>
    );
  }

  // Error state
  if (taskQuery.isError || !task) {
    return (
      <Box
        sx={{
          width: "100%",
          maxWidth: 900,
          mx: "auto",
          p: { xs: 2, md: 4 },
        }}
      >
        <Stack spacing={2}>
          <Alert
            severity="error"
            action={
              <BrandButton
                variant="outlined"
                color="primary"
                onClick={() => void taskQuery.refetch()}
              >
                Retry
              </BrandButton>
            }
          >
            {taskQuery.error instanceof Error
              ? taskQuery.error.message
              : "Unable to load this task."}
          </Alert>

          <Box>
            <BrandButton variant="text" onClick={() => void navigate({ to: "/tasks" })}>
              Back to tasks
            </BrandButton>
          </Box>
        </Stack>
      </Box>
    );
  }

  const status = statusConfig[task.status];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1000,
        mx: "auto",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 3, md: 5 },
      }}
    >
      <Stack spacing={3}>
        {/* Page navigation */}
        <Box>
          <BrandButton variant="text" onClick={() => void navigate({ to: "/tasks" })}>
            ← Back to tasks
          </BrandButton>
        </Box>

        {/* Page heading and actions */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Task Details
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Review and manage your task.
            </Typography>
          </Box>

          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
            <BrandButton variant="outlined" onClick={() => setEditOpen(true)}>
              Edit Task
            </BrandButton>

            <BrandButton variant="outlined" color="primary" onClick={() => setDeleteOpen(true)}>
              Delete
            </BrandButton>
          </Stack>
        </Stack>

        {/* Action error */}
        {actionError && (
          <Alert severity="error" onClose={() => setActionError(null)}>
            {actionError}
          </Alert>
        )}

        {/* Task information */}
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            borderRadius: 3,
            borderColor: "divider",
          }}
        >
          <Stack spacing={3}>
            {/* Title and status */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: {
                  xs: "flex-start",
                  sm: "center",
                },
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  overflowWrap: "anywhere",
                  fontWeight: 700,
                }}
              >
                {task.title}
              </Typography>

              <Chip
                label={status.label}
                color={status.color}
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Stack>

            <Divider />

            {/* Description */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Description
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  lineHeight: 1.8,
                }}
              >
                {task.description || "No description provided."}
              </Typography>
            </Box>

            <Divider />

            {/* Task dates */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 3,
              }}
            >
              <DateInformation label="Due date" value={formatDate(task.dueAt)} />

              <DateInformation label="Created" value={formatDate(task.createdAt)} />

              <DateInformation label="Last updated" value={formatDate(task.updatedAt)} />
            </Box>

            <Divider />

            {/* Status management */}
            <Box sx={{ maxWidth: 360 }}>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                Change task status
              </Typography>

              <TextField
                select
                fullWidth
                size="small"
                label="Task status"
                value={task.status}
                disabled={updateTaskMutation.isPending}
                onChange={(event) => void handleStatusChange(event.target.value as TaskStatus)}
                helperText={
                  updateTaskMutation.isPending
                    ? "Updating task status..."
                    : "Choose the current status of this task."
                }
              >
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </TextField>
            </Box>
          </Stack>
        </Paper>
      </Stack>

      {/* Edit task dialog */}
      {editOpen && (
        <TaskEditForm
          task={task}
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSaved={() => setEditOpen(false)}
        />
      )}

      {/* Delete confirmation dialog */}
      <BrandModal
        open={deleteOpen}
        onClose={() => {
          if (!deleteTaskMutation.isPending) {
            setDeleteOpen(false);
          }
        }}
        title="Delete this task?"
        actions={
          <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
            <BrandButton
              variant="outlined"
              disabled={deleteTaskMutation.isPending}
              onClick={() => setDeleteOpen(false)}
            >
              Cancel
            </BrandButton>

            <BrandButton
              color="primary"
              loading={deleteTaskMutation.isPending}
              onClick={() => void handleDelete()}
            >
              Delete Task
            </BrandButton>
          </Stack>
        }
      >
        <Typography color="text.secondary">
          This action cannot be undone. Are you sure you want to delete it?
        </Typography>
      </BrandModal>
    </Box>
  );
}

interface DateInformationProps {
  label: string;
  value: string;
}

function DateInformation({ label, value }: DateInformationProps) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
        {label}
      </Typography>

      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  );
}
