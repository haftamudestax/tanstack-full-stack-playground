import { describe, expect, it } from "vitest";

import type { TaskFilterStatus, TaskSortOption } from "./components/TaskFilters";
import { filterAndSortTasks, type TaskSearchFields } from "./task.utils";

interface TestTask extends TaskSearchFields {
  id: string;
}

const tasks: TestTask[] = [
  {
    id: "1",
    title: "Build a Responsive Dashboard",
    description: "Create the main dashboard interface.",
    status: "open",
    createdAt: new Date("2026-12-28T10:00:00Z"),
    dueAt: new Date("2027-01-10T00:00:00Z"),
  },
  {
    id: "2",
    title: "Implement User Profile",
    description: "Build user settings and account management.",
    status: "in_progress",
    createdAt: new Date("2026-12-29T10:00:00Z"),
    dueAt: new Date("2027-01-05T00:00:00Z"),
  },
  {
    id: "3",
    title: "Task Search",
    description: "Implement filtering and partial search.",
    status: "completed",
    createdAt: new Date("2026-12-30T10:00:00Z"),
    dueAt: null,
  },
];

function filterTasks(
  search = "",
  status: TaskFilterStatus = "all",
  sort: TaskSortOption = "newest",
) {
  return filterAndSortTasks(tasks, { search, status, sort });
}

describe("filterAndSortTasks", () => {
  describe("search", () => {
    it("returns all tasks when search is empty", () => {
      expect(filterTasks()).toHaveLength(3);
    });

    it("searches partial task titles", () => {
      const result = filterTasks("dash");

      expect(result.map((task) => task.id)).toEqual(["1"]);
    });

    it("searches partial task descriptions", () => {
      const result = filterTasks("filtering");

      expect(result.map((task) => task.id)).toEqual(["3"]);
    });

    it("ignores letter casing", () => {
      const result = filterTasks("DASHBOARD");

      expect(result.map((task) => task.id)).toEqual(["1"]);
    });

    it("ignores surrounding whitespace", () => {
      const result = filterTasks("  dash  ");

      expect(result.map((task) => task.id)).toEqual(["1"]);
    });

    it("returns an empty array when no task matches", () => {
      expect(filterTasks("xyz123notfound")).toEqual([]);
    });
  });

  describe("status filtering", () => {
    it.each([
      ["open", "1"],
      ["in_progress", "2"],
      ["completed", "3"],
    ] as const)("filters tasks with status %s", (status, expectedId) => {
      const result = filterTasks("", status);

      expect(result.map((task) => task.id)).toEqual([expectedId]);
    });
  });

  describe("sorting", () => {
    it("sorts newest tasks first", () => {
      expect(filterTasks("", "all", "newest").map((task) => task.id)).toEqual(["3", "2", "1"]);
    });

    it("sorts oldest tasks first", () => {
      expect(filterTasks("", "all", "oldest").map((task) => task.id)).toEqual(["1", "2", "3"]);
    });

    it("sorts titles alphabetically", () => {
      expect(filterTasks("", "all", "title_asc").map((task) => task.id)).toEqual(["1", "2", "3"]);
    });

    it("sorts titles in reverse alphabetical order", () => {
      expect(filterTasks("", "all", "title_desc").map((task) => task.id)).toEqual(["3", "2", "1"]);
    });

    it("sorts by due date with unscheduled tasks last", () => {
      expect(filterTasks("", "all", "due_date").map((task) => task.id)).toEqual(["2", "1", "3"]);
    });
  });

  it("combines search and status filters", () => {
    const result = filterTasks("user", "in_progress");

    expect(result.map((task) => task.id)).toEqual(["2"]);
  });

  it("does not modify the original task array", () => {
    const originalOrder = tasks.map((task) => task.id);

    filterTasks("", "all", "title_desc");

    expect(tasks.map((task) => task.id)).toEqual(originalOrder);
  });
});
