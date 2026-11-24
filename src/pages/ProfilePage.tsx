import { useSettings } from '../hooks/useSettings'
import { useCategories } from '../hooks/useCategories'
import { useTasks } from '../hooks/useTasks'

export function ProfilePage() {
  const { tasks } = useTasks()
  const { categories } = useCategories()
  const { settings, toggleDarkMode, toggleNotifications } = useSettings()
  const now = new Date()
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const doneThisMonth = tasks.filter((task) => task.completed && task.completedAt?.startsWith(month)).length
  const active = tasks.filter((task) => !task.completed).length

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">Your account</p><h1>Profile</h1></div></header>
      <section className="profile-card">
        <div className="avatar">U</div>
        <div><strong>My workspace</strong><p>Personal productivity</p></div>
      </section>
      <section className="stats-grid">
        <article><strong>{doneThisMonth}</strong><span>Done this month</span></article>
        <article><strong>{active}</strong><span>Active tasks</span></article>
        <article><strong>{categories.length}</strong><span>Categories</span></article>
      </section>
      <section className="settings-card">
        <h2>Preferences</h2>
        <label className="toggle-row">
          <span><strong>Dark mode</strong><small>Use a darker interface</small></span>
          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={toggleDarkMode}
          />
        </label>
        <label className="toggle-row">
          <span><strong>Notifications</strong><small>Show task reminders</small></span>
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={toggleNotifications}
          />
        </label>
      </section>
    </div>
  )
}
