import { getTasks as getTasksServerFn } from "./task.functions";
import type { Task } from "./task.types";

const TASK_PAGE_SIZE = 100;

export const taskKeys = {
  all: ["tasks"] as const,

  lists: () => [...taskKeys.all, "list"] as const,

  detail: (taskId: string) => [...taskKeys.all, "detail", taskId] as const,
};

/**
 * Retrieve every task belonging to the authenticated user.
 *
 * The server function supports a maximum of 100 tasks per request,
 * so additional requests are made when more records are available.
 */
export async function fetchAllTasks(): Promise<Task[]> {
  const allTasks: Task[] = [];
  let offset = 0;

  while (true) {
    const result = await getTasksServerFn({
      data: {
        limit: TASK_PAGE_SIZE,
        offset,
      },
    });

    allTasks.push(...result.tasks);

    if (result.tasks.length < TASK_PAGE_SIZE) {
      break;
    }

    offset += result.tasks.length;
  }

  return allTasks;
}
