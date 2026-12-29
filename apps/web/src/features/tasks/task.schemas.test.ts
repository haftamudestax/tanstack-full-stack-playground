import { describe, expect, it } from "vitest";

import {
  createTaskSchema,
  listTasksSchema,
  taskIdSchema,
  taskStatusSchema,
  updateTaskSchema,
} from "./task.schemas";

describe("taskStatusSchema", () => {
  it.each(["open", "in_progress", "completed"])("accepts status %s", (status) => {
    expect(taskStatusSchema.safeParse(status).success).toBe(true);
  });

  it("rejects an unsupported status", () => {
    expect(taskStatusSchema.safeParse("cancelled").success).toBe(false);
  });
});

describe("createTaskSchema", () => {
  it("accepts a valid task", () => {
    const result = createTaskSchema.safeParse({
      title: "Implement authentication",
      description: "Complete the authentication workflow.",
      status: "open",
      dueAt: "2027-01-15T10:00:00.000Z",
    });

    expect(result.success).toBe(true);
  });

  it("trims whitespace from the title", () => {
    const result = createTaskSchema.parse({
      title: "  Implement authentication  ",
    });

    expect(result.title).toBe("Implement authentication");
  });

  it("rejects an empty title", () => {
    expect(createTaskSchema.safeParse({ title: "   " }).success).toBe(false);
  });

  it("rejects titles exceeding 200 characters", () => {
    expect(createTaskSchema.safeParse({ title: "a".repeat(201) }).success).toBe(false);
  });

  it("accepts a nullable description", () => {
    expect(
      createTaskSchema.safeParse({
        title: "Test task",
        description: null,
      }).success,
    ).toBe(true);
  });

  it("rejects descriptions exceeding 10,000 characters", () => {
    expect(
      createTaskSchema.safeParse({
        title: "Test task",
        description: "a".repeat(10001),
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid due date", () => {
    expect(
      createTaskSchema.safeParse({
        title: "Test task",
        dueAt: "not-a-date",
      }).success,
    ).toBe(false);
  });
});

describe("updateTaskSchema", () => {
  const validId = "550e8400-e29b-41d4-a716-446655440000";

  it("accepts a valid partial update", () => {
    expect(
      updateTaskSchema.safeParse({
        id: validId,
        title: "Updated title",
      }).success,
    ).toBe(true);
  });

  it("rejects an update without any fields", () => {
    expect(updateTaskSchema.safeParse({ id: validId }).success).toBe(false);
  });

  it("accepts clearing the description", () => {
    expect(
      updateTaskSchema.safeParse({
        id: validId,
        description: null,
      }).success,
    ).toBe(true);
  });
});

describe("taskIdSchema", () => {
  it("accepts a valid UUID", () => {
    expect(
      taskIdSchema.safeParse({
        id: "550e8400-e29b-41d4-a716-446655440000",
      }).success,
    ).toBe(true);
  });

  it("rejects an invalid UUID", () => {
    expect(taskIdSchema.safeParse({ id: "invalid-id" }).success).toBe(false);
  });
});

describe("listTasksSchema", () => {
  it("applies default pagination values", () => {
    expect(listTasksSchema.parse({})).toEqual({
      limit: 20,
      offset: 0,
    });
  });

  it("accepts valid pagination values", () => {
    expect(
      listTasksSchema.safeParse({
        limit: 50,
        offset: 10,
        status: "completed",
      }).success,
    ).toBe(true);
  });

  it("rejects a limit greater than 100", () => {
    expect(listTasksSchema.safeParse({ limit: 101 }).success).toBe(false);
  });

  it("rejects a negative offset", () => {
    expect(listTasksSchema.safeParse({ offset: -1 }).success).toBe(false);
  });
});
