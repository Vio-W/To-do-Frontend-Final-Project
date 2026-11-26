import { Link, useParams } from "react-router-dom";

export function TaskFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);

  return (
    <main className="task-form-page">
      <Link to="/">Back</Link>
      <h1>{editing ? "Edit task" : "New task"}</h1>
      <p>The task form will be added in Step 5.</p>
    </main>
  );
}
