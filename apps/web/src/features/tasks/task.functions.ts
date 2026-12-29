import { createServerFn } from "@tanstack/react-start";
import { and, desc, eq } from "drizzle-orm";

import { getDatabase, tasks } from "@playground/database";

import { requireAuthMiddleware } from "@/features/auth/auth.middleware";

import { createTaskSchema, listTasksSchema, taskIdSchema, updateTaskSchema } from "./task.schemas";

import { findOwnedTask } from "./task.permissions";

/**
 * Detect a PostgreSQL unique-constraint violation.
 *
 * The database enforces unique task titles per user.
 */
function isDuplicateTaskTitle(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

/**
 * Retrieve tasks belonging to the authenticated user.
 *
 * Supports optional status filtering and pagination.
 */
export const getTasks = createServerFn({
  method: "GET",
})
  .middleware([requireAuthMiddleware])
  .validator(listTasksSchema)
  .handler(async ({ data, context }) => {
    const db = getDatabase();
    const userId = context.authUser.id;

    const conditions = data.status
      ? and(eq(tasks.userId, userId), eq(tasks.status, data.status))
      : eq(tasks.userId, userId);

    const userTasks = await db
      .select()
      .from(tasks)
      .where(conditions)
      .orderBy(desc(tasks.createdAt))
      .limit(data.limit)
      .offset(data.offset);

    return {
      tasks: userTasks,
      limit: data.limit,
      offset: data.offset,
    };
  });

/**
 * Retrieve one task belonging to the authenticated user.
 */
export const getTaskById = createServerFn({
  method: "GET",
})
  .middleware([requireAuthMiddleware])
  .validator(taskIdSchema)
  .handler(async ({ data, context }) => {
    const task = await findOwnedTask(context.authUser.id, data.id);

    if (!task) {
      throw new Error("Task not found.");
    }

    return task;
  });

/**
 * Create a task for the authenticated user.
 *
 * The user ID is never accepted from browser input.
 */
export const createTask = createServerFn({
  method: "POST",
})
  .middleware([requireAuthMiddleware])
  .validator(createTaskSchema)
  .handler(async ({ data, context }) => {
    const db = getDatabase();

    try {
      const [task] = await db
        .insert(tasks)
        .values({
          userId: context.authUser.id,
          title: data.title,
          description: data.description ?? null,
          status: data.status ?? "open",
          dueAt: data.dueAt ? new Date(data.dueAt) : null,
        })
        .returning();

      if (!task) {
        throw new Error("Unable to create task.");
      }

      return task;
    } catch (error) {
      if (isDuplicateTaskTitle(error)) {
        throw new Error("A task with this title already exists.");
      }

      throw error;
    }
  });

/**
 * Update a task belonging to the authenticated user.
 */
export const updateTask = createServerFn({
  method: "POST",
})
  .middleware([requireAuthMiddleware])
  .validator(updateTaskSchema)
  .handler(async ({ data, context }) => {
    const db = getDatabase();
    const userId = context.authUser.id;

    const { id, title, description, status, dueAt } = data;

    const updates = {
      updatedAt: new Date(),
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(status !== undefined ? { status } : {}),
      ...(dueAt !== undefined ? { dueAt: dueAt === null ? null : new Date(dueAt) } : {}),
    };

    try {
      const [task] = await db
        .update(tasks)
        .set(updates)
        .where(and(eq(tasks.id, id), eq(tasks.userId, userId)))
        .returning();

      if (!task) {
        throw new Error("Task not found.");
      }

      return task;
    } catch (error) {
      if (isDuplicateTaskTitle(error)) {
        throw new Error("A task with this title already exists.");
      }

      throw error;
    }
  });

/**
 * Delete a task belonging to the authenticated user.
 */
export const deleteTask = createServerFn({
  method: "POST",
})
  .middleware([requireAuthMiddleware])
  .validator(taskIdSchema)
  .handler(async ({ data, context }) => {
    const db = getDatabase();

    const [deletedTask] = await db
      .delete(tasks)
      .where(and(eq(tasks.id, data.id), eq(tasks.userId, context.authUser.id)))
      .returning({
        id: tasks.id,
      });

    if (!deletedTask) {
      throw new Error("Task not found.");
    }

    return {
      success: true,
      id: deletedTask.id,
    };
  });
