import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { CategoryDetailPage } from "./pages/CategoryDetailPage";
import { CategoryPage } from "./pages/CategoryPage";
import { CompletedPage } from "./pages/CompletedPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { TodayPage } from "./pages/TodayPage";
import { UpcomingPage } from "./pages/UpcomingPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<TodayPage />} />
        <Route path="upcoming" element={<UpcomingPage />} />
        <Route path="completed" element={<CompletedPage />} />
        <Route path="categories" element={<CategoryPage />} />
        <Route path="categories/:id" element={<CategoryDetailPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}