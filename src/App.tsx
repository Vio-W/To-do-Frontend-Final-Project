import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CategoryPage from "./pages/CategoryPage";
import NotFoundPage from "./pages/NotFoundPage";

function PlaceholderPage({ title }: { title: string }) {
  return <h1>{title}</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<PlaceholderPage title="Today" />} />
        <Route path="tasks" element={<PlaceholderPage title="Tasks" />} />
        <Route
          path="calendar"
          element={<PlaceholderPage title="Calendar" />}
        />
        <Route path="categories" element={<CategoryPage />} />
        <Route
          path="settings"
          element={<PlaceholderPage title="Settings" />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}