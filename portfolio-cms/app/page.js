'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function PortfolioCMS() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Projeto 1', description: 'Descrição do projeto', image: '🎨', published: true },
    { id: 2, title: 'Projeto 2', description: 'Descrição do projeto', image: '💼', published: false },
  ])
  const [editing, setEditing] = useState(null)
  const [formData, setFormData] = useState({ title: '', description: '', image: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editing) {
      setProjects(projects.map(p => p.id === editing ? { ...p, ...formData } : p))
      setEditing(null)
    } else {
      setProjects([...projects, { id: Date.now(), ...formData, published: false }])
    }
    setFormData({ title: '', description: '', image: '' })
  }

  const handleEdit = (project) => {
    setEditing(project.id)
    setFormData({ title: project.title, description: project.description, image: project.image })
  }

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id))
  }

  const togglePublish = (id) => {
    setProjects(projects.map(p => p.id === id ? { ...p, published: !p.published } : p))
  }

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h1>📁 Portfolio CMS</h1>
        <nav className={styles.nav}>
          <button className={styles.active}>Projetos</button>
          <button>Sobre</button>
          <button>Configurações</button>
        </nav>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h2>Gerenciar Projetos</h2>
          <div className={styles.stats}>
            <span>Total: {projects.length}</span>
            <span>Publicados: {projects.filter(p => p.published).length}</span>
          </div>
        </header>

        <div className={styles.content}>
          <section className={styles.form}>
            <h3>{editing ? 'Editar Projeto' : 'Novo Projeto'}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Título"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Descrição"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Emoji (ex: 🎨)"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                required
              />
              <div className={styles.formActions}>
                <button type="submit" className={styles.btnSave}>
                  {editing ? 'Atualizar' : 'Criar'}
                </button>
                {editing && (
                  <button 
                    type="button" 
                    onClick={() => {
                      setEditing(null)
                      setFormData({ title: '', description: '', image: '' })
                    }}
                    className={styles.btnCancel}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className={styles.projectsList}>
            <h3>Projetos</h3>
            <div className={styles.grid}>
              {projects.map(project => (
                <div key={project.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <span className={styles.emoji}>{project.image}</span>
                    <span className={`${styles.badge} ${project.published ? styles.published : styles.draft}`}>
                      {project.published ? 'Publicado' : 'Rascunho'}
                    </span>
                  </div>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className={styles.cardActions}>
                    <button onClick={() => handleEdit(project)}>✏️</button>
                    <button onClick={() => togglePublish(project.id)}>
                      {project.published ? '👁️' : '👁️‍🗨️'}
                    </button>
                    <button onClick={() => handleDelete(project.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
