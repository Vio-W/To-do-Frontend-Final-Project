import { useSearchParams } from "react-router-dom";

export default function NewTaskPage() {
  const [searchParams] = useSearchParams();
  const due = searchParams.get("due") ?? "";
  const validDue = /^\d{4}-\d{2}-\d{2}$/.test(due) ? due : "";

  return (
    <section>
      <h1>New task</h1>
      <p>Due date from URL: {validDue || "none"}</p>
    </section>
  );
}