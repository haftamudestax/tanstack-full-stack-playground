import { useQuery } from "@tanstack/react-query";

import { getTaskById } from "../features/tasks/task.functions";
import { taskKeys } from "../features/tasks/task.queries";

/**
 * Fetch and cache one task by its ID.
 */
export function useTask(taskId: string) {
  return useQuery({
    queryKey: taskKeys.detail(taskId),

    queryFn: () =>
      getTaskById({
        data: {
          id: taskId,
        },
      }),

    enabled: taskId.length > 0,
  });
}
