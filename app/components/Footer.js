'use client'

import { motion } from 'framer-motion'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <motion.div
          className={styles.footerContent}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.footerSection}>
            <h3>tulio.dev</h3>
            <p>Desenvolvendo o futuro, uma linha de código por vez.</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>Social</h4>
            <ul>
              <li><a href="https://github.com/tulio" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://linkedin.com/in/tulio" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="mailto:tulio@example.com">Email</a></li>
            </ul>
          </div>
        </motion.div>
        <div className={styles.footerBottom}>
          <p>&copy; 2026 Tulio. Desenvolvido com ❤️ e Next.js</p>
        </div>
      </div>
    </footer>
  )
}
