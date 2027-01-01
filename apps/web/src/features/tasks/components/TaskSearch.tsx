import { BrandInput } from "@playground/ui";

interface TaskSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function TaskSearch({ value, onChange }: TaskSearchProps) {
  return (
    <BrandInput
      label="Search tasks"
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search by title or description"
      fullWidth
    />
  );
}
