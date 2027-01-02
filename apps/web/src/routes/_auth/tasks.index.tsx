import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BrandButton, BrandProgress } from "@playground/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import {
  TaskFilters,
  type TaskFilterStatus,
  type TaskSortOption,
} from "@/features/tasks/components/TaskFilters";
import { TaskGrid } from "@/features/tasks/components/TaskGrid";
import { TaskList } from "@/features/tasks/components/TaskList";
import { TaskSearch } from "@/features/tasks/components/TaskSearch";
import { TaskSummary } from "@/features/tasks/components/TaskSummary";
import { TaskViewSwitcher, type TaskViewMode } from "@/features/tasks/components/TaskViewSwitcher";
import { filterAndSortTasks } from "@/features/tasks/task.utils";
import { useTasks } from "@/hooks/useTasks";

export const Route = createFileRoute("/_auth/tasks/")({
  component: TasksPage,
});

function TasksPage() {
  const { data: tasks, isPending, isError, error, refetch } = useTasks();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TaskFilterStatus>("all");
  const [sort, setSort] = useState<TaskSortOption>("newest");
  const [view, setView] = useState<TaskViewMode>("grid");

  const allTasks = useMemo(() => tasks ?? [], [tasks]);

  const summary = useMemo(
    () => ({
      total: allTasks.length,
      open: allTasks.filter((task) => task.status === "open").length,
      inProgress: allTasks.filter((task) => task.status === "in_progress").length,
      completed: allTasks.filter((task) => task.status === "completed").length,
    }),
    [allTasks],
  );

  const visibleTasks = useMemo(
    () => filterAndSortTasks(allTasks, { search, status, sort }),
    [allTasks, search, status, sort],
  );

  if (isPending) {
    return (
      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
        <BrandProgress variant="circular" label="Loading your tasks..." />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
        <Alert
          severity="error"
          action={
            <Box
              component="button"
              type="button"
              onClick={() => void refetch()}
              sx={{
                border: 0,
                background: "transparent",
                color: "inherit",
                cursor: "pointer",
                font: "inherit",
                fontWeight: 600,
              }}
            >
              Try again
            </Box>
          }
        >
          {error instanceof Error ? error.message : "Unable to load your tasks. Please try again."}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
      <Stack spacing={4}>
        {/* Page heading */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 700 }}>
              My Tasks
            </Typography>

            <Typography sx={{ mt: 1, color: "text.secondary" }}>
              Organize your work, stay focused, and make progress every day.
            </Typography>
          </Box>

          <Link to="/tasks/new" style={{ textDecoration: "none" }}>
            <BrandButton fullWidth startIcon={<span aria-hidden="true">+</span>}>
              Create Task
            </BrandButton>
          </Link>
        </Stack>

        {/* Task summary */}
        <TaskSummary summary={summary} />

        {/* Search, filters, sorting, and view controls */}
        <Stack spacing={2}>
          <TaskSearch value={search} onChange={setSearch} />

          <TaskFilters
            status={status}
            onStatusChange={setStatus}
            sort={sort}
            onSortChange={setSort}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", sm: "center" },
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Showing {visibleTasks.length} of {allTasks.length} tasks
            </Typography>

            <TaskViewSwitcher value={view} onChange={setView} />
          </Stack>
        </Stack>

        {/* Task results */}
        {visibleTasks.length === 0 ? (
          <Alert severity="info">
            {allTasks.length === 0
              ? "You haven't created any tasks yet. Select Create Task to get started."
              : "No tasks match your current search and filters."}
          </Alert>
        ) : view === "grid" ? (
          <TaskGrid tasks={visibleTasks} />
        ) : (
          <TaskList tasks={visibleTasks} />
        )}
      </Stack>
    </Container>
  );
}
