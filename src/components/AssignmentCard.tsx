import type { Assignment, Status } from "../data";

const nextStatus: Record<Status, Status> = {
  todo: "doing",
  doing: "done",
  done: "todo",
};

type Props = {
  assignment: Assignment;
  onAdvance: (id: string) => void;
};

export function AssignmentCard({ assignment, onAdvance }: Props) {
  return (
    <article className="card">
      <p className="course">{assignment.course}</p>
      <h2>{assignment.title}</h2>
      <p className="meta">Due {assignment.due}</p>
      <button type="button" onClick={() => onAdvance(assignment.id)}>
        Mark {nextStatus[assignment.status]}
      </button>
    </article>
  );
}
