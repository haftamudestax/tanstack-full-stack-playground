import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";

export type TaskFilterStatus = "all" | "open" | "in_progress" | "completed";

export type TaskSortOption = "newest" | "oldest" | "title_asc" | "title_desc" | "due_date";

interface TaskFiltersProps {
  status: TaskFilterStatus;
  onStatusChange: (status: TaskFilterStatus) => void;
  sort: TaskSortOption;
  onSortChange: (sort: TaskSortOption) => void;
}

export function TaskFilters({ status, onStatusChange, sort, onSortChange }: TaskFiltersProps) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "stretch", md: "center" },
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
      }}
    >
      <ToggleButtonGroup
        exclusive
        value={status}
        onChange={(_, value: TaskFilterStatus | null) => {
          if (value) onStatusChange(value);
        }}
        size="small"
        aria-label="Filter tasks by status"
        sx={{ flexWrap: "wrap" }}
      >
        <ToggleButton value="all">All Tasks</ToggleButton>
        <ToggleButton value="open">Open</ToggleButton>
        <ToggleButton value="in_progress">In Progress</ToggleButton>
        <ToggleButton value="completed">Completed</ToggleButton>
      </ToggleButtonGroup>

      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel id="task-sort-label">Sort by</InputLabel>
        <Select
          labelId="task-sort-label"
          label="Sort by"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as TaskSortOption)}
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="oldest">Oldest first</MenuItem>
          <MenuItem value="title_asc">Title: A–Z</MenuItem>
          <MenuItem value="title_desc">Title: Z–A</MenuItem>
          <MenuItem value="due_date">Due date</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
