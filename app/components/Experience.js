'use client'

import { motion } from 'framer-motion'
import styles from './Experience.module.css'

export default function Experience() {
  const experiences = [
    {
      year: '2024 - Presente',
      title: 'Freelance Full Stack Developer',
      company: 'Autônomo',
      description: 'Desenvolvimento de aplicações web completas para diversos clientes, desde landing pages até sistemas complexos.'
    },
    {
      year: '2023 - 2024',
      title: 'Frontend Developer',
      company: 'Tech Startup',
      description: 'Criação de interfaces modernas e responsivas usando React e Next.js, com foco em performance e UX.'
    },
    {
      year: '2022 - 2023',
      title: 'Junior Developer',
      company: 'Digital Agency',
      description: 'Desenvolvimento de websites e aplicações web, trabalhando com HTML, CSS, JavaScript e frameworks modernos.'
    }
  ]

  return (
    <section id="experiencia" className={styles.experience}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experiência
        </motion.h2>
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className={styles.timelineContent}>
                <span className={styles.year}>{exp.year}</span>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <p>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
