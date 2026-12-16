import type { Status } from "../data";

const options: Array<{ value: Status | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "todo", label: "To do" },
  { value: "doing", label: "Doing" },
  { value: "done", label: "Done" },
];

type Props = {
  value: Status | "all";
  onChange: (value: Status | "all") => void;
};

export function FilterBar({ value, onChange }: Props) {
  return (
    <div className="filters" role="tablist" aria-label="Filter by status">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          className={value === option.value ? "active" : undefined}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
