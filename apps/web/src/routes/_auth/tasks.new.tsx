import { useState } from "react";

import { useForm } from "@tanstack/react-form";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { BrandButton } from "@playground/ui";

import { createTaskSchema } from "@/features/tasks/task.schemas";
import type { TaskStatus } from "@/features/tasks/task.types";

import { useCreateTask } from "@/hooks/useTaskMutations";

interface TaskCreateFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export const Route = createFileRoute("/_auth/tasks/new")({
  component: CreateTaskPage,
});

const defaultValues: TaskCreateFormValues = {
  title: "",
  description: "",
  status: "open",
  dueDate: "",
};

function CreateTaskPage() {
  const navigate = useNavigate();
  const createTaskMutation = useCreateTask();

  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm({
    defaultValues,

    onSubmit: async ({ value }) => {
      setFormError(null);

      const dueAt = value.dueDate ? new Date(`${value.dueDate}T00:00:00.000Z`).toISOString() : null;

      const result = createTaskSchema.safeParse({
        title: value.title,
        description: value.description.trim() || null,
        status: value.status,
        dueAt,
      });

      if (!result.success) {
        setFormError(result.error.issues[0]?.message ?? "Please check your input.");
        return;
      }

      try {
        await createTaskMutation.mutateAsync(result.data);

        await navigate({
          to: "/tasks",
        });
      } catch (error) {
        setFormError(
          error instanceof Error ? error.message : "Unable to create this task. Please try again.",
        );
      }
    },
  });

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
      <Stack spacing={3}>
        {/* Page heading */}
        <Box>
          <Link
            to="/tasks"
            style={{
              color: "inherit",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
          >
            ← Back to tasks
          </Link>

          <Typography
            variant="h3"
            component="h1"
            sx={{
              mt: 2,
              fontWeight: 700,
            }}
          >
            Create Task
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Add a new task and organize your work.
          </Typography>
        </Box>

        {/* Create task form */}
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            borderRadius: 3,
          }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void form.handleSubmit();
            }}
          >
            <Stack spacing={3}>
              {/* Form error */}
              {formError && (
                <Alert severity="error" onClose={() => setFormError(null)}>
                  {formError}
                </Alert>
              )}

              {/* Task title */}
              <form.Field name="title">
                {(field) => (
                  <TextField
                    fullWidth
                    required
                    label="Task title"
                    placeholder="e.g. Complete project documentation"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    error={field.state.meta.isTouched && !field.state.meta.isValid}
                    helperText={
                      field.state.meta.isTouched && field.state.meta.errors.length > 0
                        ? String(field.state.meta.errors[0])
                        : `${field.state.value.length}/200 characters`
                    }
                    slotProps={{
                      htmlInput: {
                        maxLength: 200,
                      },
                    }}
                  />
                )}
              </form.Field>

              {/* Task description */}
              <form.Field name="description">
                {(field) => (
                  <TextField
                    fullWidth
                    multiline
                    minRows={4}
                    label="Description"
                    placeholder="Describe what needs to be done..."
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    error={field.state.meta.isTouched && !field.state.meta.isValid}
                    helperText={
                      field.state.meta.isTouched && field.state.meta.errors.length > 0
                        ? String(field.state.meta.errors[0])
                        : `${field.state.value.length}/10000 characters`
                    }
                    slotProps={{
                      htmlInput: {
                        maxLength: 10000,
                      },
                    }}
                  />
                )}
              </form.Field>

              {/* Task status */}
              <form.Field name="status">
                {(field) => (
                  <TextField
                    select
                    fullWidth
                    label="Status"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value as TaskStatus)}
                  >
                    <MenuItem value="open">Open</MenuItem>
                    <MenuItem value="in_progress">In Progress</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </TextField>
                )}
              </form.Field>

              {/* Due date */}
              <form.Field name="dueDate">
                {(field) => (
                  <TextField
                    fullWidth
                    type="date"
                    label="Due date"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    slotProps={{
                      inputLabel: {
                        shrink: true,
                      },
                    }}
                    helperText="Optional. Choose when this task should be completed."
                  />
                )}
              </form.Field>

              {/* Form actions */}
              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                spacing={1.5}
                sx={{
                  justifyContent: "flex-end",
                  pt: 1,
                }}
              >
                <Box
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  <Link
                    to="/tasks"
                    style={{
                      display: "block",
                      textDecoration: "none",
                    }}
                  >
                    <BrandButton
                      fullWidth
                      variant="outlined"
                      disabled={createTaskMutation.isPending}
                    >
                      Cancel
                    </BrandButton>
                  </Link>
                </Box>

                <BrandButton fullWidth type="submit" loading={createTaskMutation.isPending}>
                  Create Task
                </BrandButton>
              </Stack>
            </Stack>
          </form>
        </Paper>
      </Stack>
    </Container>
  );
}
