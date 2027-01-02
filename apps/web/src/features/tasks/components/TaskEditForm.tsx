import { useState } from "react";
import { useForm } from "@tanstack/react-form";

import Alert from "@mui/material/Alert";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { BrandButton, BrandModal } from "@playground/ui";

import { useUpdateTask } from "@/hooks/useTaskMutations";

import { updateTaskSchema } from "../task.schemas";
import type { Task, TaskStatus } from "../task.types";

interface TaskEditFormProps {
  task: Task;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

interface TaskEditFormValues {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

function getDateInputValue(value: Date | string | null): string {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toISOString().slice(0, 10);
}

export function TaskEditForm({ task, open, onClose, onSaved }: TaskEditFormProps) {
  const updateTaskMutation = useUpdateTask();
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      title: task.title,
      description: task.description ?? "",
      status: task.status,
      dueDate: getDateInputValue(task.dueAt),
    } satisfies TaskEditFormValues,

    onSubmit: async ({ value }) => {
      setFormError(null);

      const dueAt = value.dueDate ? new Date(`${value.dueDate}T00:00:00.000Z`).toISOString() : null;

      const result = updateTaskSchema.safeParse({
        id: task.id,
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
        await updateTaskMutation.mutateAsync(result.data);
        onSaved();
      } catch (error) {
        setFormError(error instanceof Error ? error.message : "Unable to update this task.");
      }
    },
  });

  return (
    <BrandModal
      open={open}
      onClose={() => {
        if (!updateTaskMutation.isPending) {
          onClose();
        }
      }}
      title="Edit Task"
      actions={
        <Stack
          direction="row"
          spacing={1}
          sx={{
            justifyContent: "flex-end",
          }}
        >
          <BrandButton variant="outlined" disabled={updateTaskMutation.isPending} onClick={onClose}>
            Cancel
          </BrandButton>

          <BrandButton
            loading={updateTaskMutation.isPending}
            onClick={() => void form.handleSubmit()}
          >
            Save Changes
          </BrandButton>
        </Stack>
      }
    >
      <Stack spacing={2}>
        {formError && <Alert severity="error">{formError}</Alert>}

        <form
          id="edit-task-form"
          onSubmit={(event) => {
            event.preventDefault();
            void form.handleSubmit();
          }}
        >
          <Stack spacing={2}>
            <form.Field name="title">
              {(field) => (
                <TextField
                  fullWidth
                  required
                  label="Task title"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  slotProps={{
                    htmlInput: {
                      maxLength: 10000,
                    },
                  }}
                  helperText={`${field.state.value.length}/200 characters`}
                />
              )}
            </form.Field>

            <form.Field name="description">
              {(field) => (
                <TextField
                  fullWidth
                  multiline
                  minRows={4}
                  label="Description"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  slotProps={{
                    htmlInput: {
                      maxLength: 10000,
                    },
                  }}
                  helperText={`${field.state.value.length}/10000 characters`}
                />
              )}
            </form.Field>

            <form.Field name="status">
              {(field) => (
                <TextField
                  select
                  fullWidth
                  label="Status"
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value as TaskStatus)}
                >
                  <MenuItem value="open">Open</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </TextField>
              )}
            </form.Field>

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
                />
              )}
            </form.Field>
          </Stack>
        </form>
      </Stack>
    </BrandModal>
  );
}
