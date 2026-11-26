import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";

export function CategoryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories, deleteCategory: removeCategory } = useCategories();
  const { tasks, clearCategory } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [priority, setPriority] = useState("all");
  const category = categories.find((item) => item.id === id);

  if (!category) {
    return (
      <div className="page">
        <h1>Category not found</h1>
        <Link to="/categories">Back to categories</Link>
      </div>
    );
  }

  const filtered = tasks.filter(
    (task) =>
      task.categoryId === id &&
      (priority === "all" || task.priority === priority),
  );

  function deleteCategory() {
    if (window.confirm(`Delete ${category.name}?`)) {
      clearCategory(category.id);
      removeCategory(category.id);
      navigate("/categories");
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <Link className="back-link" to="/categories">
            ‹ Categories
          </Link>
          <h1>{category.name}</h1>
        </div>
      </header>

      <div className="filter-row">
        <label>
          Priority
          <select
            onChange={(event) => setPriority(event.target.value)}
            value={priority}
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>
        <button
          className="text-button danger"
          onClick={deleteCategory}
          type="button"
        >
          Delete category
        </button>
      </div>

      <button
        className="button primary detail-add-task"
        onClick={() => setShowForm(true)}
        type="button"
      >
        + Add task
      </button>
      <TaskList tasks={filtered} />
      {showForm && (
        <TaskForm
          defaultCategoryId={category.id}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
