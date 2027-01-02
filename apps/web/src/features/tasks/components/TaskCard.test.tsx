// @vitest-environment jsdom

import type { ReactNode, CSSProperties } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import type { Task } from "../task.types";

import { TaskCard } from "./TaskCard";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    params,
    style,
  }: {
    children: ReactNode;
    params: { taskId: string };
    style?: CSSProperties;
  }) => (
    <a href={`/tasks/${params.taskId}`} style={style}>
      {children}
    </a>
  ),
}));

const createTask = (overrides: Partial<Task> = {}): Task =>
  ({
    id: "task-123",
    userId: "user-123",
    title: "Complete project documentation",
    description: "Write the technical documentation for the application.",
    status: "open",
    dueAt: "2027-01-15T00:00:00.000Z",
    createdAt: "2027-01-01T00:00:00.000Z",
    updatedAt: "2027-01-01T00:00:00.000Z",
    ...overrides,
  }) as Task;

describe("TaskCard", () => {
  it("renders the task title and description", () => {
    render(<TaskCard task={createTask()} />);

    expect(
      screen.getByRole("heading", {
        name: "Complete project documentation",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Write the technical documentation for the application."),
    ).toBeInTheDocument();
  });

  it("displays the correct status", () => {
    render(<TaskCard task={createTask({ status: "in_progress" })} />);

    expect(screen.getByLabelText("Task status: In Progress")).toBeInTheDocument();
  });

  it("displays the fallback when description is missing", () => {
    render(<TaskCard task={createTask({ description: null })} />);

    expect(screen.getByText("No description provided.")).toBeInTheDocument();
  });

  it("displays the fallback when no due date exists", () => {
    render(<TaskCard task={createTask({ dueAt: null })} />);

    expect(screen.getByText("Not scheduled")).toBeInTheDocument();
  });

  it("renders links to the correct task details route", () => {
    render(<TaskCard task={createTask()} />);

    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(2);

    for (const link of links) {
      expect(link).toHaveAttribute("href", "/tasks/task-123");
    }
  });

  it("displays the created and due date labels", () => {
    render(<TaskCard task={createTask()} />);

    expect(screen.getByText("Due date")).toBeInTheDocument();
    expect(screen.getByText("Created")).toBeInTheDocument();
  });

  it("displays completed status correctly", () => {
    render(<TaskCard task={createTask({ status: "completed" })} />);

    expect(screen.getByLabelText("Task status: Completed")).toBeInTheDocument();
  });
});
