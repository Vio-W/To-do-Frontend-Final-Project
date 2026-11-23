import { useParams } from "react-router-dom";

export default function TaskDetailPage() {
  const { id } = useParams();

  return (
    <section>
      <h1>Task detail</h1>
      <p>Task id: {id}</p>
    </section>
  );
}