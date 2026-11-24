import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { CategoriesProvider } from "./context/CategoriesContext";
import { SettingsProvider } from "./context/SettingsContext";
import { TasksProvider } from "./context/TasksContext";
import "./styles/tokens.css";
import "./styles/layout.css";
import "./styles/tasks.css";
import "./styles/views.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <SettingsProvider>
          <CategoriesProvider>
            <TasksProvider>
              <App />
            </TasksProvider>
          </CategoriesProvider>
        </SettingsProvider>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
);
