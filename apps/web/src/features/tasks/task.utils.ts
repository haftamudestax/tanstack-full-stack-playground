import type { TaskFilterStatus, TaskSortOption } from "./components/TaskFilters";
import type { TaskStatus } from "./task.types";

export interface TaskSearchFields {
  title: string;
  description: string | null;
  status: TaskStatus;
  createdAt: Date | string;
  dueAt: Date | string | null;
}

export interface TaskFilterOptions {
  search: string;
  status: TaskFilterStatus;
  sort: TaskSortOption;
}

function normalizeSearchValue(value: string): string {
  return value.normalize("NFKC").trim().toLocaleLowerCase();
}

export function filterAndSortTasks<T extends TaskSearchFields>(
  tasks: readonly T[],
  options: TaskFilterOptions,
): T[] {
  const normalizedSearch = normalizeSearchValue(options.search);

  const filtered = tasks.filter((task) => {
    const matchesStatus = options.status === "all" || task.status === options.status;

    const normalizedTitle = normalizeSearchValue(task.title);
    const normalizedDescription = normalizeSearchValue(task.description ?? "");

    const matchesSearch =
      normalizedSearch.length === 0 ||
      normalizedTitle.includes(normalizedSearch) ||
      normalizedDescription.includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });

  return [...filtered].sort((a, b) => {
    switch (options.sort) {
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

      case "title_asc":
        return a.title.localeCompare(b.title);

      case "title_desc":
        return b.title.localeCompare(a.title);

      case "due_date": {
        if (!a.dueAt && !b.dueAt) return 0;
        if (!a.dueAt) return 1;
        if (!b.dueAt) return -1;

        return new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime();
      }

      case "newest":
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
}
