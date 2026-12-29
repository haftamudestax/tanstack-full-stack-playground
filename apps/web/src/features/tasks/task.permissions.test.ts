import { beforeEach, describe, expect, it, vi } from "vitest";

import { and, eq } from "drizzle-orm";
import { getDatabase, tasks } from "@playground/database";

import { findOwnedTask } from "./task.permissions";

vi.mock("drizzle-orm", () => ({
  and: vi.fn((...conditions: unknown[]) => ({
    type: "and",
    conditions,
  })),
  eq: vi.fn((column: unknown, value: unknown) => ({
    type: "eq",
    column,
    value,
  })),
}));

vi.mock("@playground/database", () => ({
  getDatabase: vi.fn(),
  tasks: {
    id: { name: "id" },
    userId: { name: "userId" },
  },
}));

describe("findOwnedTask", () => {
  const userId = "550e8400-e29b-41d4-a716-446655440000";
  const taskId = "650e8400-e29b-41d4-a716-446655440000";

  const expectedTask = {
    id: taskId,
    userId,
    title: "Implement authentication",
    description: null,
    status: "open",
  };

  const limit = vi.fn();
  const where = vi.fn();
  const from = vi.fn();
  const select = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    limit.mockResolvedValue([expectedTask]);
    where.mockReturnValue({ limit });
    from.mockReturnValue({ where });
    select.mockReturnValue({ from });

    vi.mocked(getDatabase).mockReturnValue({
      select,
    } as unknown as ReturnType<typeof getDatabase>);
  });

  it("returns a task belonging to the requested user", async () => {
    const result = await findOwnedTask(userId, taskId);

    expect(result).toEqual(expectedTask);
    expect(select).toHaveBeenCalled();
    expect(from).toHaveBeenCalledWith(tasks);
    expect(limit).toHaveBeenCalledWith(1);
  });

  it("filters by both task ID and user ID", async () => {
    await findOwnedTask(userId, taskId);

    expect(eq).toHaveBeenCalledWith(tasks.id, taskId);
    expect(eq).toHaveBeenCalledWith(tasks.userId, userId);
    expect(and).toHaveBeenCalled();
  });

  it("returns null when the task does not belong to the user", async () => {
    limit.mockResolvedValue([]);

    const result = await findOwnedTask(userId, taskId);

    expect(result).toBeNull();
  });
});
