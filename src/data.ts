export type Status = "todo" | "doing" | "done";

export type Assignment = {
  id: string;
  course: string;
  title: string;
  due: string;
  status: Status;
};

export const initialAssignments: Assignment[] = [
  { id: "1", course: "CS 101", title: "Lab 3: control flow", due: "Thu", status: "doing" },
  { id: "2", course: "MATH 220", title: "Problem set 4", due: "Fri", status: "todo" },
  { id: "3", course: "PHYS 150", title: "Quiz review notes", due: "Mon", status: "done" },
  { id: "4", course: "CS 101", title: "Read chapter 5", due: "Wed", status: "todo" },
];
