'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import styles from './Stats.module.css'

export default function Stats() {
  const [counts, setCounts] = useState({ projects: 0, clients: 0, experience: 0 })

  useEffect(() => {
    const targets = { projects: 25, clients: 15, experience: 3 }
    const duration = 2000
    const steps = 60

    const interval = setInterval(() => {
      setCounts(prev => ({
        projects: Math.min(prev.projects + Math.ceil(targets.projects / steps), targets.projects),
        clients: Math.min(prev.clients + Math.ceil(targets.clients / steps), targets.clients),
        experience: Math.min(prev.experience + Math.ceil(targets.experience / steps), targets.experience),
      }))
    }, duration / steps)

    return () => clearInterval(interval)
  }, [])

  const stats = [
    { label: 'Projetos', value: counts.projects, suffix: '+' },
    { label: 'Clientes', value: counts.clients, suffix: '+' },
    { label: 'Anos', value: counts.experience, suffix: '' },
  ]

  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={styles.statCard}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <h3>{stat.value}{stat.suffix}</h3>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
