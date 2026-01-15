'use client'

import { motion } from 'framer-motion'
import styles from './Projects.module.css'

export default function Projects() {
  const projects = [
    {
      number: '01',
      title: 'E-commerce Platform',
      description: 'Plataforma completa de e-commerce com carrinho, pagamentos integrados, painel admin e sistema de avaliações.',
      tags: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
      link: 'http://localhost:3001',
      github: 'https://github.com/tulio/ecommerce-platform'
    },
    {
      number: '02',
      title: 'Task Manager Pro',
      description: 'Aplicativo de gerenciamento de tarefas com autenticação, real-time updates e colaboração em equipe.',
      tags: ['React', 'PostgreSQL', 'Socket.io', 'Redux'],
      link: 'http://localhost:3002',
      github: 'https://github.com/tulio/task-manager-pro'
    },
    {
      number: '03',
      title: 'Portfolio CMS',
      description: 'Sistema de gerenciamento de conteúdo para portfólios criativos com editor visual e templates.',
      tags: ['TypeScript', 'Express', 'React', 'AWS'],
      link: 'http://localhost:3003',
      github: 'https://github.com/tulio/portfolio-cms'
    },
    {
      number: '04',
      title: 'Social Media Dashboard',
      description: 'Dashboard analítico para redes sociais com métricas em tempo real e relatórios personalizados.',
      tags: ['Next.js', 'Python', 'FastAPI', 'Chart.js'],
      link: 'http://localhost:3004',
      github: 'https://github.com/tulio/social-media-dashboard'
    },
    {
      number: '05',
      title: 'AI Chat Bot',
      description: 'Chatbot inteligente com processamento de linguagem natural e integração com múltiplas APIs.',
      tags: ['React', 'OpenAI', 'Node.js', 'WebSocket'],
      link: 'http://localhost:3005',
      github: 'https://github.com/tulio/ai-chat-bot'
    }
  ]

  return (
    <section id="projetos" className={styles.projects}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projetos
        </motion.h2>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              className={styles.projectCard}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 10 }}
            >
              <div className={styles.projectNumber}>{project.number}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles.projectTags}>
                {project.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className={styles.projectLinks}>
                <a href={project.link} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                  Ver Projeto →
                </a>
                <a href={project.github} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
