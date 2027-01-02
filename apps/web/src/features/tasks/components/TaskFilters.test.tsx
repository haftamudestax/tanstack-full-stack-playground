// @vitest-environment jsdom

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TaskFilters, type TaskFilterStatus, type TaskSortOption } from "./TaskFilters";

describe("TaskFilters", () => {
  const defaultProps = {
    status: "all" as TaskFilterStatus,
    onStatusChange: vi.fn(),
    sort: "newest" as TaskSortOption,
    onSortChange: vi.fn(),
  };

  it("renders all status filter options", () => {
    render(<TaskFilters {...defaultProps} />);

    expect(screen.getByRole("button", { name: "All Tasks" })).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Open" })).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "In Progress" })).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Completed" })).toBeInTheDocument();
  });

  it("calls onStatusChange when a status is selected", async () => {
    const user = userEvent.setup();
    const onStatusChange = vi.fn();

    render(<TaskFilters {...defaultProps} onStatusChange={onStatusChange} />);

    await user.click(screen.getByRole("button", { name: "Completed" }));

    expect(onStatusChange).toHaveBeenCalledWith("completed");
  });

  it("does not change the status when the selected option is deselected", async () => {
    const user = userEvent.setup();
    const onStatusChange = vi.fn();

    render(<TaskFilters {...defaultProps} onStatusChange={onStatusChange} />);

    await user.click(screen.getByRole("button", { name: "All Tasks" }));

    expect(onStatusChange).not.toHaveBeenCalled();
  });

  it("renders the sort options", async () => {
    const user = userEvent.setup();

    render(<TaskFilters {...defaultProps} />);

    await user.click(screen.getByRole("combobox", { name: "Sort by" }));

    expect(screen.getByRole("option", { name: "Newest first" })).toBeInTheDocument();

    expect(screen.getByRole("option", { name: "Oldest first" })).toBeInTheDocument();

    expect(screen.getByRole("option", { name: "Due date" })).toBeInTheDocument();
  });

  it("calls onSortChange when a sort option is selected", async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();

    render(<TaskFilters {...defaultProps} onSortChange={onSortChange} />);

    await user.click(screen.getByRole("combobox", { name: "Sort by" }));

    await user.click(screen.getByRole("option", { name: "Oldest first" }));

    expect(onSortChange).toHaveBeenCalledWith("oldest");
  });

  it("supports sorting by title", async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();

    render(<TaskFilters {...defaultProps} onSortChange={onSortChange} />);

    await user.click(screen.getByRole("combobox", { name: "Sort by" }));

    await user.click(screen.getByRole("option", { name: "Title: A–Z" }));

    expect(onSortChange).toHaveBeenCalledWith("title_asc");
  });
});
