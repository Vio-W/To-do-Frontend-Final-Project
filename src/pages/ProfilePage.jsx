import {
  Bell,
  ChevronRight,
  CircleHelp,
  LogOut,
  Moon,
  Pencil,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCategories } from "../hooks/useCategories";
import { useSettings } from "../hooks/useSettings";
import { useTasks } from "../hooks/useTasks";
import { Link } from "react-router-dom";

function Switch({ on }) {
  return (
    <span aria-hidden="true" className={`prf-switch${on ? " is-on" : ""}`}>
      <span />
    </span>
  );
}

export function ProfilePage() {
  const { user, signOut, updateProfile } = useAuth();
  const { tasks } = useTasks();
  const { categories } = useCategories();
  const { settings, toggleDarkMode, toggleNotifications } = useSettings();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [editError, setEditError] = useState("");
  const [notice, setNotice] = useState("");

  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const doneThisMonth = tasks.filter(
    (task) => task.completed && task.completedAt?.startsWith(month),
  ).length;
  const activeTasks = tasks.filter((task) => !task.completed).length;
  const initial = user?.name?.trim().charAt(0).toUpperCase() || "U";

  function handleProfileSave(event) {
    event.preventDefault();
    setEditError("");
    const result = updateProfile({ name, email });
    if (!result.ok) {
      setEditError(result.error);
      return;
    }
    setEditing(false);
  }

  function handleSignOut() {
    if (window.confirm("Are you sure you want to sign out?")) {
      signOut();
      navigate("/login", { replace: true });
    }
  }

  return (
    <div className="prf">
      <header className="prf-header">
        <div>
          <h1 className="app-page-title">Profile</h1>
          <p className="prf-subtitle">Your preferences and progress</p>
        </div>
      </header>

      <div className="prf-side">
        <section aria-label="Account profile" className="prf-card">
          <div className="prf-identity">
            <div
              aria-label={`${user?.name || "User"} avatar`}
              className="prf-avatar"
              role="img"
            >
              {initial}
            </div>
            <div className="prf-identity-text">
              <strong>{user?.name || "Your profile"}</strong>
              <p>{user?.email || ""}</p>
              <button
                aria-expanded={editing}
                className="prf-edit"
                onClick={() => {
                  setName(user?.name ?? "");
                  setEmail(user?.email ?? "");
                  setEditError("");
                  setEditing((isEditing) => !isEditing);
                }}
                type="button"
              >
                <Pencil aria-hidden="true" size={14} />
                Edit profile
              </button>
            </div>
          </div>

          {editing && (
            <form className="prf-form" onSubmit={handleProfileSave}>
              <label>
                Name
                <input
                  autoComplete="name"
                  onChange={(event) => setName(event.target.value)}
                  required
                  value={name}
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                />
              </label>
              {editError && (
                <p aria-live="polite" className="prf-error" role="alert">
                  {editError}
                </p>
              )}
              <div className="prf-form-actions">
                <button
                  className="prf-btn"
                  onClick={() => setEditing(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button className="prf-btn prf-btn-primary" type="submit">
                  Save changes
                </button>
              </div>
            </form>
          )}
        </section>

        <section aria-label="Your activity" className="prf-card prf-stats">
          <div>
            <strong>{doneThisMonth}</strong>
            <span>Done this month</span>
          </div>
          <div>
            <strong>{activeTasks}</strong>
            <span>Active tasks</span>
          </div>
          <div>
            <strong>{categories.length}</strong>
            <span>Categories</span>
          </div>
        </section>
      </div>

      <div className="prf-main">
        <section aria-label="Preferences" className="prf-card prf-list">
          <button
            aria-checked={settings.darkMode}
            className="prf-row"
            onClick={toggleDarkMode}
            role="switch"
            type="button"
          >
            <span className="prf-icon">
              <Moon aria-hidden="true" size={18} />
            </span>
            <span className="prf-copy">
              <strong>Dark mode</strong>
              <small>{settings.darkMode ? "On" : "Off"}</small>
            </span>
            <Switch on={settings.darkMode} />
          </button>

          <button
            aria-checked={settings.notifications}
            className="prf-row"
            onClick={toggleNotifications}
            role="switch"
            type="button"
          >
            <span className="prf-icon">
              <Bell aria-hidden="true" size={18} />
            </span>
            <span className="prf-copy">
              <strong>Notifications</strong>
              <small>{settings.notifications ? "On" : "Off"}</small>
            </span>
            <Switch on={settings.notifications} />
          </button>

          <button
            className="prf-row"
            onClick={() => setNotice("App settings are coming soon.")}
            type="button"
          >
            <span className="prf-icon">
              <SlidersHorizontal aria-hidden="true" size={18} />
            </span>
            <span className="prf-copy">
              <strong>App settings</strong>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="prf-chevron"
              size={17}
            />
          </button>

          <button
            className="prf-row"
            onClick={() => setNotice("Help & support is coming soon.")}
            type="button"
          >
            <span className="prf-icon">
              <CircleHelp aria-hidden="true" size={18} />
            </span>
            <span className="prf-copy">
              <strong>Help &amp; support</strong>
            </span>
            <ChevronRight
              aria-hidden="true"
              className="prf-chevron"
              size={17}
            />
          </button>
        </section>

        {notice && (
          <p aria-live="polite" className="prf-notice" role="status">
            {notice}
          </p>
        )}

        <button className="prf-signout" onClick={handleSignOut} type="button">
          <LogOut aria-hidden="true" size={17} />
          Sign out
        </button>
      </div>
    </div>
  );
}
