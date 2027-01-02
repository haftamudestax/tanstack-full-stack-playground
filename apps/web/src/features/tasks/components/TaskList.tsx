import Chip from "@mui/material/Chip";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { Link } from "@tanstack/react-router";

import type { Task, TaskStatus } from "../task.types";

interface TaskListProps {
  tasks: Task[];
}

const statusConfig: Record<
  TaskStatus,
  {
    label: string;
    color: "default" | "warning" | "primary";
  }
> = {
  open: {
    label: "Open",
    color: "default",
  },
  in_progress: {
    label: "In Progress",
    color: "warning",
  },
  completed: {
    label: "Completed",
    color: "primary",
  },
};

function formatDate(value: Date | string | null): string {
  if (!value) {
    return "Not scheduled";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function TaskList({ tasks }: TaskListProps) {
  return (
    <TableContainer
      sx={{
        width: "100%",
        overflowX: "auto",
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "background.paper",
      }}
    >
      <Table
        aria-label="Tasks table"
        sx={{
          minWidth: 760,
          "& .MuiTableCell-root": {
            borderColor: "divider",
            px: 2.5,
            py: 2,
          },
        }}
      >
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: "action.hover",
            }}
          >
            <TableCell sx={{ fontWeight: 700 }}>Task</TableCell>

            <TableCell sx={{ fontWeight: 700, width: 140 }}>Status</TableCell>

            <TableCell sx={{ fontWeight: 700, width: 140 }}>Due Date</TableCell>

            <TableCell sx={{ fontWeight: 700, width: 140 }}>Created</TableCell>

            <TableCell align="right" sx={{ fontWeight: 700, width: 120 }}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tasks.map((task) => {
            const status = statusConfig[task.status];

            return (
              <TableRow
                key={task.id}
                hover
                sx={{
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                {/* Task title and description */}
                <TableCell sx={{ minWidth: 260 }}>
                  <Link
                    to="/tasks/$taskId"
                    params={{ taskId: task.id }}
                    style={{
                      color: "inherit",
                      textDecoration: "none",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        overflowWrap: "anywhere",
                        "&:hover": {
                          color: "primary.main",
                        },
                      }}
                    >
                      {task.title}
                    </Typography>
                  </Link>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "-webkit-box",
                      mt: 0.5,
                      overflow: "hidden",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {task.description || "No description provided."}
                  </Typography>
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Chip
                    size="small"
                    label={status.label}
                    color={status.color}
                    variant="outlined"
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>

                {/* Due date */}
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(task.dueAt)}
                  </Typography>
                </TableCell>

                {/* Created date */}
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {formatDate(task.createdAt)}
                  </Typography>
                </TableCell>

                {/* Action */}
                <TableCell align="right">
                  <Link
                    to="/tasks/$taskId"
                    params={{ taskId: task.id }}
                    style={{
                      color: "var(--mui-palette-primary-main)",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    View details →
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
