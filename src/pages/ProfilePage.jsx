import {
  Bell,
  ChevronRight,
  CircleHelp,
  LogOut,
  Moon,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCategories } from "../hooks/useCategories";
import { useSettings } from "../hooks/useSettings";
import { useTasks } from "../hooks/useTasks";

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
    <div className="page profile-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Preferences, progress, and more.</p>
          <h1>Profile</h1>
        </div>
      </header>

      <section aria-label="Account profile" className="profile-identity">
        <div
          aria-label={`${user?.name || "User"} avatar`}
          className="profile-avatar"
          role="img"
        >
          {initial}
        </div>
        <div className="profile-identity-details">
          <strong>{user?.name || "Your profile"}</strong>
          <p>{user?.email || ""}</p>
          <button
            className="profile-edit-trigger"
            onClick={() => {
              setName(user?.name ?? "");
              setEmail(user?.email ?? "");
              setEditError("");
              setEditing((isEditing) => !isEditing);
            }}
            type="button"
          >
            Edit profile <ChevronRight aria-hidden="true" size={15} />
          </button>
        </div>
      </section>

      {editing && (
        <form className="profile-edit-form" onSubmit={handleProfileSave}>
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
            <p aria-live="polite" className="profile-edit-error" role="alert">
              {editError}
            </p>
          )}
          <div className="profile-edit-actions">
            <button
              className="profile-secondary-button"
              onClick={() => setEditing(false)}
              type="button"
            >
              Cancel
            </button>
            <button className="profile-save-button" type="submit">
              Save changes
            </button>
          </div>
        </form>
      )}

      <section aria-label="Your activity" className="stats-grid profile-stats">
        <article>
          <strong>{doneThisMonth}</strong>
          <span>Done this month</span>
        </article>
        <article>
          <strong>{activeTasks}</strong>
          <span>Active tasks</span>
        </article>
        <article>
          <strong>{categories.length}</strong>
          <span>Categories</span>
        </article>
      </section>

      <section aria-label="Preferences" className="profile-preferences">
        <button
          aria-checked={settings.darkMode}
          className="profile-setting-row"
          onClick={toggleDarkMode}
          role="switch"
          type="button"
        >
          <Moon aria-hidden="true" size={19} />
          <span className="profile-setting-copy">
            <strong>Dark mode</strong>
            <small>{settings.darkMode ? "Dark mode is on" : "Light mode is on"}</small>
          </span>
          <span
            aria-hidden="true"
            className={`profile-switch${settings.darkMode ? " is-on" : ""}`}
          >
            <span />
          </span>
        </button>

        <button
          aria-checked={settings.notifications}
          className="profile-setting-row"
          onClick={toggleNotifications}
          role="switch"
          type="button"
        >
          <Bell aria-hidden="true" size={19} />
          <span className="profile-setting-copy">
            <strong>Notifications</strong>
          </span>
          <span className="profile-setting-value">
            {settings.notifications ? "On" : "Off"}
            <ChevronRight aria-hidden="true" size={16} />
          </span>
        </button>

        <button
          className="profile-setting-row"
          onClick={() => setNotice("App settings are coming soon.")}
          type="button"
        >
          <SlidersHorizontal aria-hidden="true" size={19} />
          <span className="profile-setting-copy">
            <strong>App settings</strong>
          </span>
          <ChevronRight aria-hidden="true" className="profile-row-chevron" size={16} />
        </button>

        <button
          className="profile-setting-row"
          onClick={() => setNotice("Help & support is coming soon.")}
          type="button"
        >
          <CircleHelp aria-hidden="true" size={19} />
          <span className="profile-setting-copy">
            <strong>Help &amp; support</strong>
          </span>
          <ChevronRight aria-hidden="true" className="profile-row-chevron" size={16} />
        </button>
      </section>
      {notice && (
        <p aria-live="polite" className="profile-notice" role="status">
          {notice}
        </p>
      )}

      <button className="profile-signout" onClick={handleSignOut} type="button">
        <LogOut aria-hidden="true" size={17} />
        Sign out
      </button>
    </div>
  );
}
