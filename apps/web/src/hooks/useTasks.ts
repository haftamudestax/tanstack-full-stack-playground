import { useQuery } from "@tanstack/react-query";

import { fetchAllTasks, taskKeys } from "../features/tasks/task.queries";

/**
 * Fetch and cache all tasks belonging to the authenticated user.
 */
export function useTasks() {
  return useQuery({
    queryKey: taskKeys.lists(),
    queryFn: fetchAllTasks,
  });
}
