import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCategories } from '../hooks/useCategories'
import { useTasks } from '../hooks/useTasks'

export function CategoryPage() {
  const { categories, addCategory: createCategory } = useCategories()
  const { tasks } = useTasks()
  const [search, setSearch] = useState('')
  const [name, setName] = useState('')
  const visible = categories.filter((category) => category.name.toLowerCase().includes(search.toLowerCase()))

  function addCategory() {
    if (!name.trim()) return
    createCategory(name, 'blue')
    setName('')
  }

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">Organize</p><h1>Categories</h1></div></header>
      <div className="category-tools">
        <input aria-label="Search categories" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search categories..." />
        <div className="add-category">
          <input aria-label="New category name" value={name} onChange={(event) => setName(event.target.value)} placeholder="New category" />
          <button className="button primary" type="button" onClick={addCategory}>Create</button>
        </div>
      </div>
      <div className="category-grid">
        {visible.map((category) => {
          const count = tasks.filter((task) => task.categoryId === category.id && !task.completed).length
          return (
            <Link className="category-card" key={category.id} to={`/categories/${category.id}`}>
              <span className="category-icon">{category.name.charAt(0).toUpperCase()}</span>
              <div><strong>{category.name}</strong><p>{count} active task{count === 1 ? '' : 's'}</p></div>
              <span className="chevron">›</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
