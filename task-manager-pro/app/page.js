'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [user, setUser] = useState('Tulio')

  useEffect(() => {
    // Simula real-time updates
    const interval = setInterval(() => {
      const now = new Date().toLocaleTimeString()
      console.log('Real-time sync:', now)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        text: newTask,
        completed: false,
        createdAt: new Date().toLocaleString(),
        user
      }])
      setNewTask('')
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>📋 Task Manager Pro</h1>
        <div className={styles.userInfo}>
          <span className={styles.onlineIndicator}>🟢</span>
          <span>{user}</span>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.inputSection}>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Nova tarefa..."
            className={styles.input}
          />
          <button onClick={addTask} className={styles.btnAdd}>
            Adicionar
          </button>
        </div>

        <div className={styles.filters}>
          <button 
            onClick={() => setFilter('all')}
            className={filter === 'all' ? styles.active : ''}
          >
            Todas ({tasks.length})
          </button>
          <button 
            onClick={() => setFilter('active')}
            className={filter === 'active' ? styles.active : ''}
          >
            Ativas ({tasks.filter(t => !t.completed).length})
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={filter === 'completed' ? styles.active : ''}
          >
            Concluídas ({tasks.filter(t => t.completed).length})
          </button>
        </div>

        <div className={styles.taskList}>
          {filteredTasks.length === 0 ? (
            <p className={styles.empty}>Nenhuma tarefa encontrada</p>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className={styles.taskItem}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className={styles.checkbox}
                />
                <div className={styles.taskContent}>
                  <p className={task.completed ? styles.completed : ''}>
                    {task.text}
                  </p>
                  <small>{task.createdAt} - {task.user}</small>
                </div>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className={styles.btnDelete}
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>{tasks.length}</h3>
            <p>Total</p>
          </div>
          <div className={styles.statCard}>
            <h3>{tasks.filter(t => !t.completed).length}</h3>
            <p>Pendentes</p>
          </div>
          <div className={styles.statCard}>
            <h3>{tasks.filter(t => t.completed).length}</h3>
            <p>Concluídas</p>
          </div>
        </div>
      </main>
    </div>
  )
}
