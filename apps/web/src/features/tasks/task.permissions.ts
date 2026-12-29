import { and, eq } from "drizzle-orm";

import { getDatabase, tasks } from "@playground/database";

/**
 * Retrieve a task only when it belongs to the authenticated user.
 *
 * The user ID must come from server-side authentication context.
 */
export async function findOwnedTask(userId: string, taskId: string) {
  const db = getDatabase();

  const [task] = await db
    .select()
    .from(tasks)
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .limit(1);

  return task ?? null;
}
