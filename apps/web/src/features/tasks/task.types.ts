import type { tasks } from "@playground/database";

export type Task = typeof tasks.$inferSelect;
export type TaskStatus = Task["status"];

export interface TaskListResult {
  tasks: Task[];
  limit: number;
  offset: number;
}
