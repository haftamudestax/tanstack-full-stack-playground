import { z } from "zod";

export const taskStatusSchema = z.enum(["open", "in_progress", "completed"]);

const taskTitleSchema = z
  .string()
  .trim()
  .min(1, "Task title is required.")
  .max(200, "Task title must not exceed 200 characters.");

const taskDescriptionSchema = z
  .string()
  .trim()
  .max(10000, "Task description must not exceed 10,000 characters.")
  .nullable();

const taskDueAtSchema = z
  .string()
  .datetime({ offset: true, message: "Enter a valid due date." })
  .nullable();

export const taskIdSchema = z.object({
  id: z.string().uuid("Invalid task ID."),
});

export const listTasksSchema = z.object({
  status: taskStatusSchema.optional(),
  limit: z.number().int().min(1).max(100).default(20),
  offset: z.number().int().min(0).default(0),
});

export const createTaskSchema = z.object({
  title: taskTitleSchema,
  description: taskDescriptionSchema.optional(),
  status: taskStatusSchema.optional(),
  dueAt: taskDueAtSchema.optional(),
});

export const updateTaskSchema = z
  .object({
    id: z.string().uuid("Invalid task ID."),
    title: taskTitleSchema.optional(),
    description: taskDescriptionSchema.optional(),
    status: taskStatusSchema.optional(),
    dueAt: taskDueAtSchema.optional(),
  })
  .refine(
    (data) =>
      data.title !== undefined ||
      data.description !== undefined ||
      data.status !== undefined ||
      data.dueAt !== undefined,
    {
      message: "At least one field must be provided for an update.",
    },
  );

export type ListTasksInput = z.infer<typeof listTasksSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
