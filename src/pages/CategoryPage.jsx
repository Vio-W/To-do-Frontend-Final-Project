import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
export function CategoryPage() {
  const { categories, addCategory: createCategory } = useCategories();
  const { tasks } = useTasks();
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const visible = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()),
  );
  function addCategory() {
    if (!name.trim()) return;
    createCategory(name, "blue");
    setName("");
  }
  return _jsxs("div", {
    className: "page",
    children: [
      _jsx("header", {
        className: "page-header",
        children: _jsxs("div", {
          children: [
            // _jsx("p", { className: "eyebrow", children: "Organize" }),
            _jsx("h1", { className: "app-page-title", children: "Categories" }),
          ],
        }),
      }),
      _jsxs("div", {
        className: "category-tools",
        children: [
          _jsx("input", {
            "aria-label": "Search categories",
            value: search,
            onChange: (event) => setSearch(event.target.value),
            placeholder: "Search categories...",
          }),
          _jsxs("div", {
            className: "add-category",
            children: [
              _jsx("input", {
                "aria-label": "New category name",
                value: name,
                onChange: (event) => setName(event.target.value),
                placeholder: "New category",
              }),
              _jsx("button", {
                className: "button primary",
                type: "button",
                onClick: addCategory,
                children: "Create",
              }),
            ],
          }),
        ],
      }),
      _jsx("div", {
        className: "category-grid",
        children: visible.map((category) => {
          const count = tasks.filter(
            (task) => task.categoryId === category.id && !task.completed,
          ).length;
          return _jsxs(
            Link,
            {
              className: "category-card",
              to: `/categories/${category.id}`,
              children: [
                _jsx("span", {
                  className: "category-icon",
                  children: category.name.charAt(0).toUpperCase(),
                }),
                _jsxs("div", {
                  children: [
                    _jsx("strong", { children: category.name }),
                    _jsxs("p", {
                      children: [count, " active task", count === 1 ? "" : "s"],
                    }),
                  ],
                }),
                _jsx("span", { className: "chevron", children: "\u203A" }),
              ],
            },
            category.id,
          );
        }),
      }),
    ],
  });
}
