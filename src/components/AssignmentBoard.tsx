import { useMemo, useState } from "react";
import { initialAssignments, type Assignment, type Status } from "../data";
import { AssignmentCard } from "./AssignmentCard";
import { FilterBar } from "./FilterBar";

export function AssignmentBoard() {
  const [items, setItems] = useState<Assignment[]>(initialAssignments);
  const [filter, setFilter] = useState<Status | "all">("all");

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.status === filter)),
    [filter, items],
  );

  function advance(id: string) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        const status: Status =
          item.status === "todo" ? "doing" : item.status === "doing" ? "done" : "todo";
        return { ...item, status };
      }),
    );
  }

  return (
    <section>
      <FilterBar value={filter} onChange={setFilter} />
      <div className="grid">
        {visible.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} onAdvance={advance} />
        ))}
      </div>
    </section>
  );
}
