import SvgIcon from "@mui/material/SvgIcon";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";

export type TaskViewMode = "list" | "grid";

interface TaskViewSwitcherProps {
  value: TaskViewMode;
  onChange: (value: TaskViewMode) => void;
}

export function TaskViewSwitcher({ value, onChange }: TaskViewSwitcherProps) {
  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      value={value}
      aria-label="Task layout"
      onChange={(_, nextValue: TaskViewMode | null) => {
        if (nextValue) onChange(nextValue);
      }}
    >
      <ToggleButton value="list" aria-label="List view">
        <Tooltip title="List view">
          <SvgIcon>
            <path d="M4 5h2v2H4zm4 0h12v2H8zM4 11h2v2H4zm4 0h12v2H8zM4 17h2v2H4zm4 0h12v2H8z" />
          </SvgIcon>
        </Tooltip>
      </ToggleButton>

      <ToggleButton value="grid" aria-label="Grid view">
        <Tooltip title="Grid view">
          <SvgIcon>
            <path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z" />
          </SvgIcon>
        </Tooltip>
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
