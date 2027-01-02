import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createTask as createTaskServerFn,
  deleteTask as deleteTaskServerFn,
  updateTask as updateTaskServerFn,
} from "../features/tasks/task.functions";

import type { CreateTaskInput, UpdateTaskInput } from "../features/tasks/task.schemas";

import { taskKeys } from "../features/tasks/task.queries";

/**
 * Create a task and refresh the task list.
 */
export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) =>
      createTaskServerFn({
        data: input,
      }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: taskKeys.lists(),
      });
    },
  });
}

/**
 * Update a task and refresh its list and detail queries.
 */
export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateTaskInput) =>
      updateTaskServerFn({
        data: input,
      }),

    onSuccess: async (updatedTask) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: taskKeys.lists(),
        }),

        queryClient.invalidateQueries({
          queryKey: taskKeys.detail(updatedTask.id),
        }),
      ]);
    },
  });
}

/**
 * Delete a task and remove its cached detail.
 */
export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) =>
      deleteTaskServerFn({
        data: {
          id: taskId,
        },
      }),

    onSuccess: async (_result, taskId) => {
      await queryClient.invalidateQueries({
        queryKey: taskKeys.lists(),
      });

      queryClient.removeQueries({
        queryKey: taskKeys.detail(taskId),
      });
    },
  });
}
