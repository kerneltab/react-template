import { AssignmentBoard } from "./components/AssignmentBoard";

export function App() {
  return (
    <main>
      <header>
        <p className="eyebrow">This week</p>
        <h1>Assignment board</h1>
        <p className="lede">Filter by status and cycle a card when you make progress.</p>
      </header>
      <AssignmentBoard />
    </main>
  );
}
