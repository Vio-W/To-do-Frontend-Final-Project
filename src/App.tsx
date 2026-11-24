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
        <Route
          path="upcoming"
          element={<PlaceholderPage title="Upcoming" />}
        />
        <Route
          path="completed"
          element={<PlaceholderPage title="Completed" />}
        />
        <Route path="categories" element={<CategoryPage />} />
        <Route
          path="profile"
          element={<PlaceholderPage title="Profile" />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}